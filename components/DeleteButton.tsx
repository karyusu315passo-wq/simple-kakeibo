"use client";

import { useTransition } from "react";
import { deleteExpense } from "@/app/actions";

// 支出の削除ボタン（押すと確認してから削除する）
export default function DeleteButton({ id, label }: { id: string; label: string }) {
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!window.confirm(`${label} を削除しますか？`)) {
      return;
    }
    startTransition(async () => {
      const result = await deleteExpense(id);
      if (result?.error) {
        window.alert(result.error);
      }
    });
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={pending}
      aria-label={`${label} を削除`}
      className="rounded px-2 py-1 text-xs text-red-600 hover:bg-red-50 disabled:opacity-50"
    >
      {pending ? "削除中…" : "削除"}
    </button>
  );
}
