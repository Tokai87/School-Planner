-- Rancang+ — parent/guardian consent for primary-school accounts.
-- Stores when the student confirmed that a parent/guardian knows about and agrees to the account.
-- Nullable: older accounts have no record; secondary students and parents never set it.
alter table public.profiles
  add column if not exists guardian_consent_at timestamptz;
