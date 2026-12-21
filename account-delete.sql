-- Ankaa Academy: lets a signed-in learner delete their own account and all its data.
-- Required by Google Play (User Data policy, account deletion). Run once in Supabase → SQL Editor.
-- Safe to run again. Each learner can only ever delete themselves: the function reads auth.uid().

create table if not exists public.deletion_log (
  id bigserial primary key,
  deleted_at timestamptz not null default now(),
  note text
);
alter table public.deletion_log enable row level security;   -- no policies: not readable from the app
revoke all on public.deletion_log from anon, authenticated;

create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not signed in';
  end if;
  -- Each table is cleared only if it exists, so this works whichever of the other scripts have been run.
  if to_regclass('public.progress_history') is not null then execute 'delete from public.progress_history where user_id = $1' using uid; end if;
  if to_regclass('public.progress') is not null then execute 'delete from public.progress where user_id = $1' using uid; end if;
  if to_regclass('public.tester_feedback') is not null then execute 'delete from public.tester_feedback where user_id = $1' using uid; end if;
  if to_regclass('public.admin_log') is not null then execute 'delete from public.admin_log where user_id = $1' using uid; end if;
  if to_regclass('public.admins') is not null then execute 'delete from public.admins where user_id = $1' using uid; end if;
  delete from auth.users where id = uid;            -- also removes sessions and identities
  insert into public.deletion_log (note) values ('account deleted by its owner');   -- no personal data kept
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
