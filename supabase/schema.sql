-- シンプル家計簿のデータベース設計
-- 何度実行しても同じ結果になるように書いている

-- ===== 支出テーブル =====
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  -- 誰の支出か（ログインしているユーザー）。ユーザーが消えたら支出も消す
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  spent_on date not null,                                -- 使った日
  amount integer not null check (amount > 0),            -- 金額（1円以上）
  category text not null check (
    category in ('食費', '日用品', '交通費', '娯楽', '交際費', 'その他')
  ),                                                     -- カテゴリ（lib/categories.ts と同じ6種類）
  memo text not null default '',                         -- メモ（空でもよい）
  created_at timestamptz not null default now()
);

-- 「自分の今月の支出」をすばやく探すための索引
create index if not exists expenses_user_spent_on_idx
  on public.expenses (user_id, spent_on desc);

-- ===== 予算テーブル（1人1つ、毎月同じ金額） =====
create table if not exists public.budgets (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  amount integer not null check (amount >= 0),
  updated_at timestamptz not null default now()
);

-- ===== ユーザー設定テーブル（1人1行。今はテーマだけ） =====
create table if not exists public.user_settings (
  user_id uuid primary key default auth.uid() references auth.users (id) on delete cascade,
  theme text not null default 'pocket' check (theme in ('pocket', 'mono')),  -- lib/settings.ts と同じ値
  updated_at timestamptz not null default now()
);

-- ===== Row Level Security：自分のデータだけを読み書きできるようにする =====
alter table public.expenses enable row level security;
alter table public.budgets enable row level security;
alter table public.user_settings enable row level security;

drop policy if exists "自分の支出だけ見られる" on public.expenses;
create policy "自分の支出だけ見られる" on public.expenses
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "自分の支出だけ追加できる" on public.expenses;
create policy "自分の支出だけ追加できる" on public.expenses
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "自分の支出だけ削除できる" on public.expenses;
create policy "自分の支出だけ削除できる" on public.expenses
  for delete to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "自分の予算だけ見られる" on public.budgets;
create policy "自分の予算だけ見られる" on public.budgets
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "自分の予算だけ追加できる" on public.budgets;
create policy "自分の予算だけ追加できる" on public.budgets
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "自分の予算だけ変更できる" on public.budgets;
create policy "自分の予算だけ変更できる" on public.budgets
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "自分の設定だけ見られる" on public.user_settings;
create policy "自分の設定だけ見られる" on public.user_settings
  for select to authenticated using ((select auth.uid()) = user_id);

drop policy if exists "自分の設定だけ追加できる" on public.user_settings;
create policy "自分の設定だけ追加できる" on public.user_settings
  for insert to authenticated with check ((select auth.uid()) = user_id);

drop policy if exists "自分の設定だけ変更できる" on public.user_settings;
create policy "自分の設定だけ変更できる" on public.user_settings
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
