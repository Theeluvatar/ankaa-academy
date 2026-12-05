-- Ankaa Academy: admin dashboard access and editing. Run in Supabase → SQL Editor, AFTER progress-safety.sql.
-- Safe to run again: it replaces the functions and keeps existing data.
-- Creates a private list of admins and one function that returns every learner's account and progress,
-- callable only by someone on that list. Learners still see only their own data.

create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;  -- no policies: nobody can read or change it from the app
revoke all on public.admins from anon, authenticated;

insert into public.admins (user_id)
select id from auth.users where email = 'brahim.eloidii@gmail.com'
on conflict do nothing;

create or replace function public.admin_overview()
returns table (
  user_id uuid, email text, first_name text, created_at timestamptz,
  confirmed boolean, last_sign_in_at timestamptz, progress_updated timestamptz, data jsonb
)
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then
    raise exception 'not authorised';
  end if;
  return query
    select u.id, u.email::text, (u.raw_user_meta_data->>'first_name')::text, u.created_at,
           u.email_confirmed_at is not null, u.last_sign_in_at, p.updated_at, p.data
    from auth.users u
    left join public.progress p on p.user_id = u.id
    order by u.created_at;
end;
$$;

revoke all on function public.admin_overview() from public, anon;
grant execute on function public.admin_overview() to authenticated;

-- ---------- Editing learners (admin only) ----------
create table if not exists public.admin_log (
  id bigserial primary key,
  admin_id uuid not null,
  user_id uuid not null,
  action text not null,
  detail jsonb,
  at timestamptz not null default now()
);
alter table public.admin_log enable row level security;
revoke all on public.admin_log from anon, authenticated;

create or replace function public.admin_history(p_user uuid)
returns table (id bigint, saved_at timestamptz, lessons int, leaves text, data jsonb)
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then raise exception 'not authorised'; end if;
  return query
    select h.id, h.saved_at,
           (select count(*)::int from jsonb_object_keys(coalesce((h.data->>'done')::jsonb, '{}'::jsonb))),
           h.data->>'pts', h.data
    from public.progress_history h where h.user_id = p_user order by h.saved_at desc limit 50;
end; $$;

-- p_mode = 'merge'   : adds to what the learner has (nothing can be lost)
-- p_mode = 'replace' : stores exactly p_data (can remove things); the previous state is snapshotted first
create or replace function public.admin_save_progress(p_user uuid, p_data jsonb, p_mode text, p_note text default null)
returns void
language plpgsql security definer set search_path = public as $$
begin
  if not exists (select 1 from public.admins a where a.user_id = auth.uid()) then raise exception 'not authorised'; end if;
  if p_mode = 'replace' then perform set_config('ankaa.override', 'on', true); end if;
  insert into public.progress (user_id, data, updated_at) values (p_user, p_data, now())
  on conflict (user_id) do update set data = excluded.data, updated_at = now();
  perform set_config('ankaa.override', 'off', true);
  insert into public.admin_log (admin_id, user_id, action, detail) values (auth.uid(), p_user, p_mode, jsonb_build_object('note', p_note));
end; $$;

revoke all on function public.admin_history(uuid) from public, anon;
revoke all on function public.admin_save_progress(uuid, jsonb, text, text) from public, anon;
grant execute on function public.admin_history(uuid) to authenticated;
grant execute on function public.admin_save_progress(uuid, jsonb, text, text) to authenticated;
