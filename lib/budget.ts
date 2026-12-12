import { cache } from "react";
import { createClient } from "@/lib/supabase/server";

// 自分の月の予算を取り出す（まだ設定していなければ null）
// cache で包むと、1回の表示の中で何度呼んでもデータベースへの問い合わせは1回で済む
export const getBudget = cache(async (): Promise<number | null> => {
  const supabase = await createClient();
  const { data, error } = await supabase.from("budgets").select("amount").maybeSingle();

  if (error) {
    throw new Error(`予算を読み込めませんでした：${error.message}`);
  }
  return data?.amount ?? null;
});
