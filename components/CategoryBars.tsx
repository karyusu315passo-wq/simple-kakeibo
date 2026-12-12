import type { Expense } from "@/lib/expenses";

// カテゴリ別の支出を、金額の多い順に横棒グラフで表示する
// 「何に使いすぎているか」が一番上に来るので、すぐ分かる
export default function CategoryBars({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return <p className="text-sm text-zinc-500">支出を追加すると、カテゴリ別のグラフが表示されます。</p>;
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
              <span>{r.category}</span>
              <span>
                <span className="font-semibold">{r.amount.toLocaleString()}円</span>
                <span className="ml-2 inline-block w-10 text-right text-xs text-zinc-500">{percent}%</span>
              </span>
            </div>
            <div className="h-2 w-full">
              <div
                className="h-full rounded bg-[#257de0]"
                style={{ width: `${(r.amount / max) * 100}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}
