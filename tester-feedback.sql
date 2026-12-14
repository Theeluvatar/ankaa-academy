-- Ankaa Academy: tester questionnaire answers. Run in Supabase → SQL Editor, AFTER admin-setup.sql.
-- Safe to run again. Creates one table: each signed-in learner can send answers and read only their own;
-- admins (the list made by admin-setup.sql) read everyone's answers through tester_feedback_all().

create table if not exists public.tester_feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  answers jsonb not null,
  lang text,
  created_at timestamptz not null default now()
);
alter table public.tester_feedback enable row level security;

drop policy if exists "send own feedback" on public.tester_feedback;
create policy "send own feedback" on public.tester_feedback
  for insert to authenticated with check (user_id = auth.uid());

drop policy if exists "read own feedback" on public.tester_feedback;
create policy "read own feedback" on public.tester_feedback
  for select to authenticated using (user_id = auth.uid());

revoke all on public.tester_feedback from anon;
grant select, insert on public.tester_feedback to authenticated;

create or replace function public.tester_feedback_all()
returns table (id bigint, user_id uuid, email text, first_name text, created_at timestamptz, lang text, answers jsonb)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then
    raise exception 'not authorised';
  end if;
  return query
    select f.id, f.user_id, u.email::text, (u.raw_user_meta_data->>'first_name')::text, f.created_at, f.lang, f.answers
    from public.tester_feedback f
    join auth.users u on u.id = f.user_id
    order by f.created_at desc;
end;
$$;

revoke all on function public.tester_feedback_all() from public, anon;
grant execute on function public.tester_feedback_all() to authenticated;
