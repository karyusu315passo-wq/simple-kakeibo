import Link from "next/link";

type Props = {
  monthLabel: string; // 例："2026年12月"
  total: number; // 今月の支出合計
  budget: number | null; // 月の予算（未設定なら null）
};

// 今月の合計・予算・残り金額を表示するカード
export default function SummaryCard({ monthLabel, total, budget }: Props) {
  const yen = (n: number) => `${n.toLocaleString()}円`;

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-zinc-500">{monthLabel}</p>
      <div className="flex items-baseline justify-between">
        <span className="text-sm">今月の支出</span>
        <span className="text-3xl font-bold">{yen(total)}</span>
      </div>

      {budget === null ? (
        <Link href="/settings" className="text-sm text-blue-600 underline">
          予算を設定すると、残り金額が表示されます
        </Link>
      ) : (
        <BudgetDetail total={total} budget={budget} yen={yen} />
      )}
    </div>
  );
}

function BudgetDetail({
  total,
  budget,
  yen,
}: {
  total: number;
  budget: number;
  yen: (n: number) => string;
}) {
  const remaining = budget - total;
  const isOver = remaining < 0;
  // 使った割合（%）。予算0円のときは割り算できないので、使っていれば100%とする
  const percent = budget > 0 ? Math.round((total / budget) * 100) : total > 0 ? 100 : 0;
  const barWidth = Math.min(percent, 100);

  return (
    <>
      <div className="flex justify-between text-sm">
        <span>予算</span>
        <span>{yen(budget)}</span>
      </div>
      <div className={`flex justify-between font-semibold ${isOver ? "text-red-600" : "text-green-700"}`}>
        <span>{isOver ? "予算オーバー" : "残り"}</span>
        <span>{yen(Math.abs(remaining))}</span>
      </div>
      <div className="flex items-center gap-2">
        <div
          className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-200"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="予算を使った割合"
        >
          <div
            className={`h-full rounded-full ${isOver ? "bg-red-500" : percent >= 80 ? "bg-amber-500" : "bg-green-500"}`}
            style={{ width: `${barWidth}%` }}
          />
        </div>
        <span className="w-12 text-right text-xs text-zinc-500">{percent}%</span>
      </div>
    </>
  );
}
