import type { Expense } from "@/lib/expenses";
import DeleteButton from "./DeleteButton";

// 支出の一覧（新しい順）
export default function ExpenseList({ expenses }: { expenses: Expense[] }) {
  if (expenses.length === 0) {
    return <p className="text-sm text-zinc-500">今月の支出はまだありません。</p>;
  }

  return (
    <ul className="divide-y divide-zinc-100">
      {expenses.map((e) => (
        <li key={e.id} className="flex items-center justify-between py-2">
          <div>
            <p>
              <span className="font-semibold">{e.amount.toLocaleString()}円</span>
              <span className="ml-2 rounded bg-zinc-100 px-2 py-0.5 text-xs">{e.category}</span>
            </p>
            <p className="text-xs text-zinc-500">
              {e.spent_on.slice(5).replace("-", "/")}
              {e.memo && `　${e.memo}`}
            </p>
          </div>
          <DeleteButton
            id={e.id}
            label={`${e.spent_on.slice(5).replace("-", "/")} の ${e.category} ${e.amount.toLocaleString()}円`}
          />
        </li>
      ))}
    </ul>
  );
}
