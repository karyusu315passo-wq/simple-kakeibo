"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveBudget } from "./actions";

// 月の予算の入力フォーム
export default function BudgetForm({ current }: { current: number | null }) {
  const [state, formAction, pending] = useActionState(saveBudget, null);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm text-muted">
        月の予算（円）
        <input
          type="number"
          name="amount"
          min={0}
          step={1}
          inputMode="numeric"
          required
          defaultValue={current ?? ""}
          placeholder="例：50000"
          className="field"
        />
      </label>

      {state && "error" in state && <p className="text-sm text-bad">{state.error}</p>}
      {state && "ok" in state && (
        <p className="text-sm text-good">
          保存しました。<Link href="/" className="link">ホームに戻る</Link>
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="btn-primary"
      >
        {pending ? "保存中…" : "保存する"}
      </button>
    </form>
  );
}
