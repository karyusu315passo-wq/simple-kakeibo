import type { Expense } from "@/lib/expenses";
import { CATEGORY_ICONS } from "@/lib/categories";
import { WORDS, type Theme } from "@/lib/themes";
import DeleteButton from "./DeleteButton";

// 支出の一覧（新しい順）
export default function ExpenseList({ expenses, theme }: { expenses: Expense[]; theme: Theme }) {
  const w = WORDS[theme];

  if (expenses.length === 0) {
    return <p className="text-sm text-muted">{w.listEmpty}</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {expenses.map((e) => {
        const date = e.spent_on.slice(5).replace("-", "/");
        return (
          <li key={e.id} className="flex items-center justify-between gap-2 py-2.5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="theme-icon text-2xl" aria-hidden="true">
                {CATEGORY_ICONS[e.category]}
              </span>
              <div className="min-w-0">
                <p>
                  <span className="font-bold">{e.amount.toLocaleString()}円</span>
                  <span className="ml-2 rounded-ctl bg-soft px-2 py-0.5 text-xs">{e.category}</span>
                </p>
                <p className="truncate text-xs text-muted">
                  {date}
                  {e.memo && `　${e.memo}`}
                </p>
              </div>
            </div>
            <DeleteButton
              id={e.id}
              label={`${date} の ${e.category} ${e.amount.toLocaleString()}円`}
              theme={theme}
            />
          </li>
        );
      })}
    </ul>
  );
}
