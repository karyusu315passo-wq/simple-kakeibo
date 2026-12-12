import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { currentMonthRange } from "@/lib/month";

// 支出1件の形（supabase/schema.sql の expenses テーブルと同じ）
export type Expense = {
  id: string;
  spent_on: string;
  amount: number;
  category: string;
  memo: string;
};

// 今月の自分の支出を、新しい順に取り出す
// （Row Level Security があるので、自分の支出しか返ってこない）
// cache で包むと、一覧・合計・グラフで使っても問い合わせは1回で済む
export const getThisMonthExpenses = cache(async (): Promise<Expense[]> => {
  // 先に接続を作る（createClient の中で、現在時刻を使ってよい状態にしている）
  const supabase = await createClient();
  const { start, end } = currentMonthRange();
  const { data, error } = await supabase
    .from("expenses")
    .select("id, spent_on, amount, category, memo")
    .gte("spent_on", start)
    .lte("spent_on", end)
    .order("spent_on", { ascending: false })
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(`支出を読み込めませんでした：${error.message}`);
  }
  return data;
});
