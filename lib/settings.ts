import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { DEFAULT_THEME, isTheme, type Theme } from "@/lib/themes";

// 自分が選んだテーマを取り出す（まだ選んでいなければ「ぽけっと」）
// cache で包むと、1回の表示の中で何度呼んでも問い合わせは1回で済む
export const getTheme = cache(async (): Promise<Theme> => {
  const supabase = await createClient();
  const { data } = await supabase.from("user_settings").select("theme").maybeSingle();
  const theme = data?.theme;
  return isTheme(theme) ? theme : DEFAULT_THEME;
});
