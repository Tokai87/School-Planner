-- Rancang+ — let a signed-in user permanently delete their own account.
-- Every user table references auth.users(id) ON DELETE CASCADE, so deleting the auth user
-- removes profile, children, subjects, timetable, tasks, exams, notes, events and parent links.
-- Profile photos are removed by the app (Storage API) before this is called.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = public, auth
as $$
declare uid uuid := auth.uid();
begin
  if uid is null then raise exception 'not authenticated'; end if;
  delete from auth.users where id = uid;
end;
$$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
