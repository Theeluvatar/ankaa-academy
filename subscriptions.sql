-- Ankaa Academy: subscriptions table. Brahim runs this once in Supabase > SQL Editor.
-- Each learner can READ their own row. Nobody can write from the app: rows are written only by the
-- Edge Functions stripe-webhook and stripe-cancel, which run on Supabase's servers.

create table if not exists public.subscriptions (
  user_id              uuid primary key references auth.users(id) on delete cascade,
  source               text not null default 'stripe',   -- 'stripe', 'play' or 'comp' (complimentary)
  status               text not null default 'active',   -- Stripe status: active, trialing, past_due, canceled...
  plan                 text,                              -- 'month', 'year' or 'founding'
  price_cad            numeric,
  comp                 boolean not null default false,    -- complimentary access (team, Google reviewer)
  stripe_customer      text,
  stripe_sub           text unique,
  current_period_end   timestamptz,
  cancel_at_period_end boolean not null default false,
  updated_at           timestamptz not null default now()
);

alter table public.subscriptions enable row level security;

drop policy if exists "read own subscription" on public.subscriptions;
create policy "read own subscription" on public.subscriptions
  for select using (auth.uid() = user_id);
-- No insert, update or delete policy on purpose: the app cannot change a subscription.

-- Complimentary full access: Brahim's account and the Google Play reviewer account.
-- Replace REVIEWER_EMAIL with the reviewer account's address before running (or delete that line).
insert into public.subscriptions (user_id, source, status, plan, comp)
select id, 'comp', 'active', 'comp', true from auth.users
where email in ('brahim.eloidii@gmail.com', 'REVIEWER_EMAIL')
on conflict (user_id) do update set comp = true, status = 'active', updated_at = now();
