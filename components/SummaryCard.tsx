import Link from "next/link";
import { WORDS, type Theme } from "@/lib/themes";

type Props = {
  monthLabel: string; // 例："2026年12月"
  total: number; // 今月の支出合計
  budget: number | null; // 月の予算（未設定なら null）
  theme: Theme;
  children?: React.ReactNode; // 連続記録やひとことを下に表示する
};

const yen = (n: number) => `${n.toLocaleString()}円`;

// 今月の合計・予算・残り金額を表示するカード
export default function SummaryCard({ monthLabel, total, budget, theme, children }: Props) {
  const w = WORDS[theme];

  return (
    <div className="flex flex-col gap-2">
      <p className="text-sm text-muted">{monthLabel}</p>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-sm">{w.spentThisMonth}</span>
        <span className="text-4xl font-bold tracking-tight">{yen(total)}</span>
      </div>

      {budget === null ? (
        <Link href="/settings" className="link text-sm">
          {w.setBudget}
        </Link>
      ) : (
        <BudgetDetail total={total} budget={budget} theme={theme} />
      )}

      {children}
    </div>
  );
}

function BudgetDetail({ total, budget, theme }: { total: number; budget: number; theme: Theme }) {
  const w = WORDS[theme];
  const remaining = budget - total;
  const isOver = remaining < 0;
  // 使った割合（%）。予算0円のときは割り算できないので、使っていれば100%とする
  const percent = budget > 0 ? Math.round((total / budget) * 100) : total > 0 ? 100 : 0;
  const barWidth = Math.min(percent, 100);
  const barColor = isOver ? "bg-bad" : percent >= 80 ? "bg-warn" : "bg-good";

  return (
    <>
      <div className="flex justify-between text-sm text-muted">
        <span>{w.budget}</span>
        <span>{yen(budget)}</span>
      </div>
      <p className={`text-right text-lg font-bold ${isOver ? "text-bad" : "text-good"}`}>
        {isOver ? w.over(yen(-remaining)) : w.remaining(yen(remaining))}
      </p>
      <div className="flex items-center gap-2">
        <div
          className="h-3 flex-1 overflow-hidden rounded-full bg-soft"
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="予算を使った割合"
        >
          <div className={`h-full rounded-full ${barColor}`} style={{ width: `${barWidth}%` }} />
        </div>
        <span className="w-12 text-right text-xs text-muted">{percent}%</span>
      </div>
    </>
  );
}
