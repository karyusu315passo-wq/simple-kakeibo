"use client";

import { useActionState, useEffect, useRef } from "react";
import { addExpense } from "@/app/actions";
import { CATEGORIES, CATEGORY_ICONS } from "@/lib/categories";
import { WORDS, type Theme } from "@/lib/themes";

// 支出の追加フォーム（入力は4項目だけ）
export default function ExpenseForm({ today, theme }: { today: string; theme: Theme }) {
  const w = WORDS[theme];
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

  return (
    <form ref={formRef} action={formAction} className="grid grid-cols-2 gap-3">
      <label className="flex flex-col gap-1 text-sm text-muted">
        {w.date}
        <input type="date" name="spent_on" defaultValue={today} required className="field" />
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        {w.amount}
        <input
          type="number"
          name="amount"
          min={1}
          step={1}
          inputMode="numeric"
          required
          placeholder="例：1200"
          className="field"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        {w.category}
        <select name="category" defaultValue={CATEGORIES[0]} className="field">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {theme === "pocket" ? `${CATEGORY_ICONS[c]} ${c}` : c}
            </option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        {w.memo}
        <input type="text" name="memo" maxLength={100} placeholder="例：ランチ" className="field" />
      </label>

      {state && "error" in state && <p className="col-span-2 text-sm text-bad">{state.error}</p>}

      <button type="submit" disabled={pending} className="btn-primary col-span-2">
        {pending ? w.adding : w.add}
      </button>
    </form>
  );
}
