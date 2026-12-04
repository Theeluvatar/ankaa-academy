-- Ankaa Academy: admin dashboard access. Run once in Supabase → SQL Editor.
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
