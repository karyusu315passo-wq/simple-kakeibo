import { Suspense } from "react";
import { io } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getThisMonthExpenses } from "@/lib/expenses";
import { todayInTokyo } from "@/lib/month";
import ExpenseForm from "@/components/ExpenseForm";
import ExpenseList from "@/components/ExpenseList";
import { logout } from "./login/actions";

// ログイン中のユーザーを表示する部分
async function UserBar() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email ?? "";

  return (
    <div className="flex items-center justify-between text-sm text-zinc-600">
      <span>{email} でログイン中</span>
      <form action={logout}>
        <button type="submit" className="text-blue-600 underline">
          ログアウト
        </button>
      </form>
    </div>
  );
}

// 支出の追加フォーム（今日の日付はサーバーで日本時間を計算して渡す）
async function AddSection() {
  await io(); // ここから先はアクセスのたびに実行する（今日の日付は毎回変わるため）
  return <ExpenseForm today={todayInTokyo()} />;
}

// 今月の支出一覧
async function ListSection() {
  const expenses = await getThisMonthExpenses();
  return <ExpenseList expenses={expenses} />;
}

function Loading() {
  return <p className="text-sm text-zinc-400">読み込み中…</p>;
}

const cardClass = "rounded-lg bg-white p-4 shadow";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 px-4 py-8">
      <h1 className="text-2xl font-bold">シンプル家計簿</h1>
      <Suspense fallback={<Loading />}>
        <UserBar />
      </Suspense>

      <section className={cardClass}>
        <h2 className="mb-3 font-semibold">支出を追加</h2>
        <Suspense fallback={<Loading />}>
          <AddSection />
        </Suspense>
      </section>

      <section className={cardClass}>
        <h2 className="mb-3 font-semibold">今月の支出</h2>
        <Suspense fallback={<Loading />}>
          <ListSection />
        </Suspense>
      </section>
    </main>
  );
}
