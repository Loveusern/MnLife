
-- Copy and Paste this into Supabase SQL Editor to set up your database

-- 1. Create the users table matching the TypeScript interface
create table if not exists public.users (
  phone text primary key,
  uid text unique not null,
  name text,
  password text,
  balance numeric default 0,
  "vipLevel" text default 'INTERN',
  "vipActivationDate" text,
  "joinDate" text,
  "totalEarnings" numeric default 0,
  "todayEarnings" numeric default 0,
  "tasksCompletedToday" integer default 0,
  "teamCount" integer default 0,
  "level1Count" integer default 0,
  "level2Count" integer default 0,
  "level3Count" integer default 0,
  "vipTeamCount" integer default 0,
  "nonVipTeamCount" integer default 0,
  "teamDeposit" numeric default 0,
  "teamWithdraw" numeric default 0,
  "teamReferCommission" numeric default 0,
  "teamTaskCommission" numeric default 0,
  "todayReferCount" integer default 0,
  "referralCode" text unique, -- MADE UNIQUE to prevent duplicates
  "referrer" text,
  "hasBot" boolean default false,
  avatar text default 'Abby',
  pin text,
  "withdrawMethod" text,
  "withdrawNumber" text
);

-- 2. Create Transactions table for history
create table if not exists public.transactions (
  id uuid default gen_random_uuid() primary key,
  "userPhone" text not null references public.users(phone),
  type text not null,
  amount numeric not null,
  description text,
  created_at timestamptz default now()
);

-- 3. Enable Row Level Security (RLS)
alter table public.users enable row level security;
alter table public.transactions enable row level security;

-- 4. Create Policy to allow read/write access (Since we are using Anon Key for now)
-- Note: In a production app, you would tighten these policies.
create policy "Enable all access for public users"
on public.users
for all
using (true)
with check (true);

create policy "Enable all access for public transactions"
on public.transactions
for all
using (true)
with check (true);

-- 5. Enable Realtime
alter publication supabase_realtime add table public.users;
alter publication supabase_realtime add table public.transactions;

-- 6. INSERT OFFICIAL ADMIN USER (Master Account)
-- This account has the code 'MN-OFFICIAL' which first users will use.
INSERT INTO public.users 
(phone, uid, name, password, balance, "vipLevel", "referralCode", "joinDate", "hasBot")
VALUES 
('01700000000', '100000', 'MNLife Admin', 'admin123', 999999, 'CHAIRMAN', 'MN-OFFICIAL', now(), true)
ON CONFLICT (phone) DO NOTHING;
