import { Suspense } from "react";
import Link from "next/link";
import { getBudget } from "@/lib/budget";
import { getTheme } from "@/lib/settings";
import ThemeScope, { PageLoading } from "@/components/ThemeScope";
import BudgetForm from "./BudgetForm";
import ThemePicker from "./ThemePicker";

// 今のテーマを読み込んで、選ぶ部分に渡す
async function ThemeSection() {
  const theme = await getTheme();
  return <ThemePicker current={theme} />;
}

// 今の予算を読み込んでフォームに渡す
async function BudgetSection() {
  const budget = await getBudget();
  return <BudgetForm current={budget} />;
}

function Loading() {
  return <p className="text-sm text-muted">読み込み中…</p>;
}

export default function SettingsPage() {
  return (
    <Suspense fallback={<PageLoading />}>
      <ThemeScope>
        <main className="mx-auto flex w-full max-w-xl flex-1 flex-col gap-4 px-4 py-8">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">設定</h1>
            <Link href="/" className="link text-sm">
              ホームに戻る
            </Link>
          </div>

          <section className="card">
            <h2 className="mb-1 font-bold">テーマ</h2>
            <p className="mb-3 text-sm text-muted">好きな見た目を選んでください。どの端末でも同じテーマになります。</p>
            <Suspense fallback={<Loading />}>
              <ThemeSection />
            </Suspense>
          </section>

          <section className="card">
            <h2 className="mb-1 font-bold">月の予算</h2>
            <p className="mb-3 text-sm text-muted">毎月この金額を予算として、残り金額を計算します。</p>
            <Suspense fallback={<Loading />}>
              <BudgetSection />
            </Suspense>
          </section>
        </main>
      </ThemeScope>
    </Suspense>
  );
}
