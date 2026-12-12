import { Suspense } from "react";
import { io } from "next/cache";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { getThisMonthExpenses } from "@/lib/expenses";
import { getBudget } from "@/lib/budget";
import { getTheme } from "@/lib/settings";
import { WORDS } from "@/lib/themes";
import { currentMonthRange, todayInTokyo } from "@/lib/month";
import ThemeScope, { PageLoading } from "@/components/ThemeScope";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import SummaryCard from "@/components/SummaryCard";
import CategoryBars from "@/components/CategoryBars";
import Message from "@/components/Message";
import { getStreak } from "@/lib/streak";
import { logout } from "./login/actions";

// ログイン中のユーザーを表示する部分
async function UserBar() {
  const [supabase, theme] = await Promise.all([createClient(), getTheme()]);
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email ?? "";
  const w = WORDS[theme];

  return (
    <div className="flex items-center justify-between gap-2 text-sm text-muted">
      <span className="truncate">
        {email} {w.loggedIn}
      </span>
      <form action={logout}>
        <button type="submit" className="link">
          {w.logout}
        </button>
      </form>
    </div>
  );
}

// 今月の合計・予算・残り金額
async function SummarySection() {
  const [expenses, budget, theme, streak] = await Promise.all([
    getThisMonthExpenses(),
    getBudget(),
    getTheme(),
    getStreak(),
  ]);
  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  // 今月いちばん多いカテゴリ
  const byCategory = new Map<string, number>();
  for (const e of expenses) {
    byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amount);
  }
  const topCategory = [...byCategory.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  return (
    <SummaryCard monthLabel={currentMonthRange().label} total={total} budget={budget} theme={theme}>
      <Message theme={theme} streak={streak} total={total} budget={budget} topCategory={topCategory} />
    </SummaryCard>
  );
}

// カテゴリ別の横棒グラフ
async function CategorySection() {
  const [expenses, theme] = await Promise.all([getThisMonthExpenses(), getTheme()]);
  return (
    <>
      <h2 className="mb-3 font-bold">{WORDS[theme].categoryTitle}</h2>
      <CategoryBars expenses={expenses} theme={theme} />
    </>
  );
}

// 支出の追加フォーム（今日の日付はサーバーで日本時間を計算して渡す）
async function AddSection() {
  const theme = await getTheme();
  await io(); // ここから先はアクセスのたびに実行する（今日の日付は毎回変わるため）
  return (
    <>
      <h2 className="mb-3 font-bold">{WORDS[theme].addTitle}</h2>
      <ExpenseForm today={todayInTokyo()} theme={theme} />
    </>
  );
}

// 今月の支出一覧
async function ListSection() {
  const [expenses, theme] = await Promise.all([getThisMonthExpenses(), getTheme()]);
  return (
    <>
      <h2 className="mb-3 font-bold">{WORDS[theme].listTitle}</h2>
      <ExpenseList expenses={expenses} theme={theme} />
    </>
  );
}

// ページの上の部分（タイトルと設定へのリンク）
async function Header() {
  const theme = await getTheme();
  return (
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-bold">
        <span className="theme-icon mr-1" aria-hidden="true">
          🐷
        </span>
        シンプル家計簿
      </h1>
      <Link href="/settings" className="link text-sm">
        {WORDS[theme].settings}
      </Link>
    </div>
  );
}

function Loading() {
  return <p className="text-sm text-muted">読み込み中…</p>;
}

export default function Home() {
  return (
    <Suspense fallback={<PageLoading />}>
      <ThemeScope>
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 px-4 py-8">
          <Header />
          <Suspense fallback={<Loading />}>
            <UserBar />
          </Suspense>

          <section className="card">
            <Suspense fallback={<Loading />}>
              <SummarySection />
            </Suspense>
          </section>

          <section className="card">
            <Suspense fallback={<Loading />}>
              <CategorySection />
            </Suspense>
          </section>

          <section className="card">
            <Suspense fallback={<Loading />}>
              <AddSection />
            </Suspense>
          </section>

          <section className="card">
            <Suspense fallback={<Loading />}>
              <ListSection />
            </Suspense>
          </section>
        </main>
      </ThemeScope>
    </Suspense>
  );
}
