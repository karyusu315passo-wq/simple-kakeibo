"use client";

import { useTransition } from "react";
import { deleteExpense } from "@/app/actions";
import { WORDS, type Theme } from "@/lib/themes";

// 支出の削除ボタン（押すと確認してから削除する）
export default function DeleteButton({ id, label, theme }: { id: string; label: string; theme: Theme }) {
  const w = WORDS[theme];
  const [pending, startTransition] = useTransition();

  function handleClick() {
    if (!window.confirm(w.confirmDelete(label))) {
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
      className="btn-danger"
    >
      <span className="theme-icon" aria-hidden="true">
        🗑️
      </span>
      {pending ? w.deleting : w.delete}
    </button>
  );
}
