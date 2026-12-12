"use client";

import Link from "next/link";
import { useActionState } from "react";
import { saveBudget } from "./actions";

// 月の予算の入力フォーム
export default function BudgetForm({ current }: { current: number | null }) {
  const [state, formAction, pending] = useActionState(saveBudget, null);

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1 text-sm">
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
          className="rounded border border-zinc-300 px-3 py-2 text-base"
        />
      </label>

      {state && "error" in state && <p className="text-sm text-red-600">{state.error}</p>}
      {state && "ok" in state && (
        <p className="text-sm text-green-700">
          保存しました。<Link href="/" className="underline">ホームに戻る</Link>
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {pending ? "保存中…" : "保存する"}
      </button>
    </form>
  );
}
