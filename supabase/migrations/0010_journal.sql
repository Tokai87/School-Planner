-- Rancang+ — Jurnal (private journal for secondary students).
-- Strictly private: only the owner (user_id = auth.uid()) can read or write. There is intentionally NO
-- parent policy and no parent_links join, so linked parents can never see journal entries.
-- Rows are removed with the account (ON DELETE CASCADE from auth.users).
create table if not exists public.journal_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  entry_date date not null default current_date,
  mood smallint check (mood between 1 and 5),
  title text check (char_length(title) <= 120),
  body text not null check (char_length(btrim(body)) between 1 and 5000),
  subject_id uuid references public.subjects(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists journal_entries_user_date on public.journal_entries (user_id, entry_date desc, created_at desc);

alter table public.journal_entries enable row level security;
revoke all on table public.journal_entries from anon, authenticated;
grant select, insert, update, delete on table public.journal_entries to authenticated;
drop policy if exists "journal_entries_own" on public.journal_entries;
create policy "journal_entries_own" on public.journal_entries
  for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));
