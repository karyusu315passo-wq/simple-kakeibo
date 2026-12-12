"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { CATEGORIES } from "@/lib/categories";

export type FormState = { error: string } | { ok: true } | null;

// 支出を追加する
export async function addExpense(_prev: FormState, formData: FormData): Promise<FormState> {
  const spentOn = String(formData.get("spent_on") ?? "");
  const amount = Number(formData.get("amount"));
  const category = String(formData.get("category") ?? "");
  const memo = String(formData.get("memo") ?? "").trim();

  // 入力のチェック（データベースでもチェックしているが、分かりやすいメッセージを出すためにここでも確認する）
  if (!/^\d{4}-\d{2}-\d{2}$/.test(spentOn)) {
    return { error: "日付を入力してください。" };
  }
  if (!Number.isInteger(amount) || amount < 1) {
    return { error: "金額は1円以上の整数で入力してください。" };
  }
  if (!(CATEGORIES as readonly string[]).includes(category)) {
    return { error: "カテゴリを選んでください。" };
  }

  const supabase = await createClient();
  // user_id は書かなくても、データベースがログイン中のユーザーを自動で入れる
  const { error } = await supabase
    .from("expenses")
    .insert({ spent_on: spentOn, amount, category, memo });

  if (error) {
    return { error: `追加できませんでした：${error.message}` };
  }

  revalidatePath("/"); // 一覧や合計を最新にする
  return { ok: true };
}

// 支出を削除する
// （Row Level Security があるので、他の人の支出の id を送られても削除されない）
export async function deleteExpense(id: string): Promise<{ error: string } | null> {
  const supabase = await createClient();
  const { error } = await supabase.from("expenses").delete().eq("id", id);

  if (error) {
    return { error: `削除できませんでした：${error.message}` };
  }

  revalidatePath("/");
  return null;
}
