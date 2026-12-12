import { Suspense } from "react";
import Link from "next/link";
import { getBudget } from "@/lib/budget";
import BudgetForm from "./BudgetForm";

// 今の予算を読み込んでフォームに渡す
async function BudgetSection() {
  const budget = await getBudget();
  return <BudgetForm current={budget} />;
}

export default function SettingsPage() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 px-4 py-8">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">設定</h1>
        <Link href="/" className="text-sm text-blue-600 underline">
          ホームに戻る
        </Link>
      </div>
      <section className="rounded-lg bg-white p-4 shadow">
        <h2 className="mb-1 font-semibold">月の予算</h2>
        <p className="mb-3 text-sm text-zinc-500">毎月この金額を予算として、残り金額を計算します。</p>
        <Suspense fallback={<p className="text-sm text-zinc-400">読み込み中…</p>}>
          <BudgetSection />
        </Suspense>
      </section>
    </main>
  );
}
