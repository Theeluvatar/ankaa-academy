-- Ankaa Academy: courses unlocked with leaves. Brahim runs this once in Supabase > SQL Editor.
-- Each learner can READ their own unlocks. Rows are written only by the Edge Function "leaf-unlock",
-- which checks the learner's saved leaves, the 19-course ceiling and the undo rule.

create table if not exists public.leaf_unlocks (
  id         bigint generated always as identity primary key,
  user_id    uuid not null references auth.users(id) on delete cascade,
  course_id  text not null,
  cost       integer not null,
  created_at timestamptz not null default now(),
  undone_at  timestamptz
);
create unique index if not exists leaf_unlocks_active on public.leaf_unlocks (user_id, course_id) where undone_at is null;

alter table public.leaf_unlocks enable row level security;
drop policy if exists "read own leaf unlocks" on public.leaf_unlocks;
create policy "read own leaf unlocks" on public.leaf_unlocks for select using (auth.uid() = user_id);
-- No insert, update or delete policy on purpose: the app cannot change an unlock by itself.
