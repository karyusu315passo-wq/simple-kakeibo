"use client";

import { useActionState, useEffect, useRef } from "react";
import { addExpense } from "@/app/actions";
import { CATEGORIES } from "@/lib/categories";

// 支出の追加フォーム（入力は4項目だけ）
export default function ExpenseForm({ today }: { today: string }) {
  const [state, formAction, pending] = useActionState(addExpense, null);
  const formRef = useRef<HTMLFormElement>(null);

  // 追加できたら、金額とメモを空に戻す（日付とカテゴリはそのまま）
  useEffect(() => {
    if (state && "ok" in state && formRef.current) {
      const form = formRef.current;
      (form.elements.namedItem("amount") as HTMLInputElement).value = "";
      (form.elements.namedItem("memo") as HTMLInputElement).value = "";
      (form.elements.namedItem("amount") as HTMLInputElement).focus();
    }
  }, [state]);

  const inputClass = "rounded border border-zinc-300 px-3 py-2 text-base";

  return (
    <form ref={formRef} action={formAction} className="grid grid-cols-2 gap-3">
      <label className="flex flex-col gap-1 text-sm">
        日付
        <input type="date" name="spent_on" defaultValue={today} required className={inputClass} />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        金額（円）
        <input
          type="number"
          name="amount"
          min={1}
          step={1}
          inputMode="numeric"
          required
          placeholder="例：1200"
          className={inputClass}
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        カテゴリ
        <select name="category" defaultValue={CATEGORIES[0]} className={inputClass}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm">
        メモ（任意）
        <input type="text" name="memo" maxLength={100} placeholder="例：ランチ" className={inputClass} />
      </label>

      {state && "error" in state && (
        <p className="col-span-2 text-sm text-red-600">{state.error}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="col-span-2 rounded bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {pending ? "追加中…" : "追加する"}
      </button>
    </form>
  );
}
