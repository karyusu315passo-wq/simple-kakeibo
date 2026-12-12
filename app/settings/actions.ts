"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isTheme } from "@/lib/themes";

// テーマを保存する（まだなければ作り、あれば上書きする）
export async function saveTheme(formData: FormData): Promise<void> {
  const theme = formData.get("theme");
  if (!isTheme(theme)) {
    return;
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) {
    return;
  }

  const { error } = await supabase
    .from("user_settings")
    .upsert({ user_id: userId, theme, updated_at: new Date().toISOString() });
  if (error) {
    throw new Error(`テーマを保存できませんでした：${error.message}`);
  }

  revalidatePath("/");
  revalidatePath("/settings");
}

export type BudgetState = { error: string } | { ok: true } | null;

// 月の予算を保存する（まだなければ作り、あれば上書きする）
export async function saveBudget(_prev: BudgetState, formData: FormData): Promise<BudgetState> {
  const amount = Number(formData.get("amount"));
  if (!Number.isInteger(amount) || amount < 0) {
    return { error: "予算は0円以上の整数で入力してください。" };
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (!userId) {
    return { error: "ログインし直してください。" };
  }

  const { error } = await supabase
    .from("budgets")
    .upsert({ user_id: userId, amount, updated_at: new Date().toISOString() });

  if (error) {
    return { error: `保存できませんでした：${error.message}` };
  }

  revalidatePath("/"); // ホームの残り金額を最新にする
  revalidatePath("/settings");
  return { ok: true };
}
