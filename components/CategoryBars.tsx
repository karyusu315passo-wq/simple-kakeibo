import type { Expense } from "@/lib/expenses";
import { CATEGORY_ICONS } from "@/lib/categories";
import { WORDS, type Theme } from "@/lib/themes";

// カテゴリ別の支出を、金額の多い順に横棒グラフで表示する
// 「何に使いすぎているか」が一番上に来るので、すぐ分かる
export default function CategoryBars({ expenses, theme }: { expenses: Expense[]; theme: Theme }) {
  const w = WORDS[theme];

  if (expenses.length === 0) {
    return <p className="text-sm text-muted">{w.categoryEmpty}</p>;
  }

  // カテゴリごとに金額を合計する
  const totals = new Map<string, number>();
  for (const e of expenses) {
    totals.set(e.category, (totals.get(e.category) ?? 0) + e.amount);
  }
  const rows = [...totals.entries()]
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount); // 多い順

  const total = rows.reduce((sum, r) => sum + r.amount, 0);
  const max = rows[0].amount; // 一番多いカテゴリの棒を100%の長さにする

  return (
    <ul className="flex flex-col gap-3">
      {rows.map((r) => {
        const percent = Math.round((r.amount / total) * 100);
        return (
          <li key={r.category}>
            <div className="mb-1 flex items-baseline justify-between text-sm">
              <span>
                <span className="theme-icon mr-1" aria-hidden="true">
                  {CATEGORY_ICONS[r.category]}
                </span>
                {r.category}
              </span>
              <span>
                <span className="font-bold">{r.amount.toLocaleString()}円</span>
                <span className="ml-2 inline-block w-10 text-right text-xs text-muted">{percent}%</span>
              </span>
            </div>
            <div className="h-2.5 w-full">
              <div className="h-full rounded-full bg-bar" style={{ width: `${(r.amount / max) * 100}%` }} />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
