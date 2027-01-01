-- TRIZ 雲端上鎖：只有名單裡的帳號登入後才能讀寫。不會刪除或修改任何專案資料，可以重複執行。
-- 用法（在 TRIZ 的 Supabase 專案）：
--   1. Authentication（登入管理）→ Users → Add user（新增使用者），建立自己的 email 和密碼，勾選 Auto Confirm User（自動確認）。
--   2. 網站登入成功後，打開 SQL Editor，貼上這整份，把下面的〈你的 email〉換成剛才的 email，按 Run（執行）。
-- email 只在 Supabase 裡填，填好的內容不可存回 GitHub。
begin;

create table if not exists public.app_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null default 'editor' check (role in ('owner','editor')),
  created_at timestamptz not null default now()
);
alter table public.app_admins enable row level security;
revoke all on public.app_admins from anon, authenticated;
grant select on public.app_admins to authenticated;
drop policy if exists admins_read_self on public.app_admins;
create policy admins_read_self on public.app_admins for select to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_app_admin() returns boolean
language sql stable security invoker set search_path = '' as $$
  select exists (select 1 from public.app_admins where user_id = (select auth.uid()));
$$;
revoke all on function public.is_app_admin() from public, anon;
grant execute on function public.is_app_admin() to authenticated;

-- 找不到這個 email 就整份取消，不會變成連自己都進不去
do $$
declare n int; p record;
begin
  insert into public.app_admins (user_id, role)
    select id, 'owner' from auth.users where lower(email) = lower(trim('〈你的 email〉'))
    on conflict (user_id) do nothing;
  select count(*) into n from public.app_admins;
  if n = 0 then raise exception '找不到這個 email，沒有做任何改變。請先建立使用者，並把〈你的 email〉換成同一個 email。'; end if;
  -- 移除舊的「全部開放」規則，不管當初叫什麼名字
  for p in select policyname from pg_policies where schemaname = 'public' and tablename = 'triz_projects' loop
    execute format('drop policy %I on public.triz_projects', p.policyname);
  end loop;
end $$;
alter table public.triz_projects enable row level security;
revoke all on public.triz_projects from public, anon, authenticated;
grant select, insert, update, delete on public.triz_projects to authenticated;
create policy admin_all on public.triz_projects for all to authenticated
  using ((select public.is_app_admin())) with check ((select public.is_app_admin()));

commit;
-- 檢查：應該看到自己的帳號
select u.email, a.role from public.app_admins a join auth.users u on u.id = a.user_id;
