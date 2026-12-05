-- Ankaa Academy: server-side protection of learner progress. Run once in Supabase → SQL Editor.
-- 1. Every save is MERGED with what is already stored: lessons done and collections are united,
--    scores and leaves keep the best value. No app version, old or new, can erase progress by saving.
-- 2. An hourly snapshot of each learner's progress is kept in progress_history, so it can be restored.

create table if not exists public.progress_history (
  id bigserial primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  data jsonb not null,
  saved_at timestamptz not null default now()
);
create index if not exists progress_history_user on public.progress_history (user_id, saved_at desc);
alter table public.progress_history enable row level security;   -- no policies: not readable from the app
revoke all on public.progress_history from anon, authenticated;

create or replace function public.progress_merge()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  k text;
  o jsonb; n jsonb; m jsonb;
  old_done int; new_done int;
begin
  -- An administrator's deliberate edit (admin_save_progress in 'replace' mode) is stored exactly as sent,
  -- after a snapshot of the previous state.
  if current_setting('ankaa.override', true) = 'on' then
    insert into public.progress_history (user_id, data) values (old.user_id, old.data);
    return new;
  end if;
  begin
    -- Snapshot before the change: at most hourly, and always when lessons would be lost
    old_done := (select count(*) from jsonb_object_keys(coalesce((old.data->>'done')::jsonb, '{}'::jsonb)));
    new_done := (select count(*) from jsonb_object_keys(coalesce((new.data->>'done')::jsonb, '{}'::jsonb)));
    if old_done > 0 and (new_done < old_done or not exists (
         select 1 from public.progress_history h where h.user_id = old.user_id and h.saved_at > now() - interval '1 hour')) then
      insert into public.progress_history (user_id, data) values (old.user_id, old.data);
    end if;

    -- Union of objects: lessons done, card collection, card answers, hidden courses
    foreach k in array array['done','coll','cardAns','hid'] loop
      o := coalesce((old.data->>k)::jsonb, '{}'::jsonb);
      n := coalesce((new.data->>k)::jsonb, '{}'::jsonb);
      if jsonb_typeof(o) = 'object' and jsonb_typeof(n) = 'object' and o <> '{}'::jsonb then
        new.data := jsonb_set(new.data, array[k], to_jsonb((o || n)::text), true);
      end if;
    end loop;

    -- Best value per key: module quizzes, exams, last visits
    foreach k in array array['quiz','exam','last'] loop
      o := coalesce((old.data->>k)::jsonb, '{}'::jsonb);
      n := coalesce((new.data->>k)::jsonb, '{}'::jsonb);
      if jsonb_typeof(o) = 'object' and jsonb_typeof(n) = 'object' and o <> '{}'::jsonb then
        select coalesce(jsonb_object_agg(key, best), '{}'::jsonb) into m
        from (
          select key, max(value) as best from (
            select key, (value#>>'{}')::numeric as value from jsonb_each(o) where (value#>>'{}') ~ '^-?[0-9.]+$'
            union all
            select key, (value#>>'{}')::numeric from jsonb_each(n) where (value#>>'{}') ~ '^-?[0-9.]+$'
          ) s group by key
        ) t;
        new.data := jsonb_set(new.data, array[k], to_jsonb((n || m)::text), true);
      end if;
    end loop;

    -- Leaves: never go down
    if (old.data->>'pts') ~ '^[0-9.]+$' then
      new.data := jsonb_set(new.data, '{pts}',
        to_jsonb(greatest((old.data->>'pts')::numeric, coalesce(nullif(new.data->>'pts','')::numeric, 0))::text), true);
    end if;
  exception when others then
    -- Never block a save because of an unexpected value; keep the incoming data as sent
    return new;
  end;
  return new;
end;
$$;

drop trigger if exists progress_merge_before_update on public.progress;
create trigger progress_merge_before_update
  before update on public.progress
  for each row execute function public.progress_merge();

-- To restore a learner from a snapshot (admin, in the SQL Editor):
--   select id, saved_at, (select count(*) from jsonb_object_keys((data->>'done')::jsonb)) as lessons
--   from public.progress_history where user_id = (select id from auth.users where email = 'LEARNER EMAIL') order by saved_at desc;
--   update public.progress set data = (select data from public.progress_history where id = SNAPSHOT_ID)
--   where user_id = (select id from auth.users where email = 'LEARNER EMAIL');
