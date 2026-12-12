import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { todayInTokyo } from "@/lib/month";

const DAY_MS = 24 * 60 * 60 * 1000;

// "YYYY-MM-DD" の前日を返す
function previousDay(date: string): string {
  return new Date(new Date(`${date}T00:00:00Z`).getTime() - DAY_MS).toISOString().slice(0, 10);
}

// 支出を「記録した日」が何日続いているかを数える
// - 使った日（spent_on）ではなく、記録した日時（created_at）を日本時間の日付にして数える
// - 今日まだ記録していなければ、昨日から数える（夜に記録する人でも途切れないように）
export const getStreak = cache(async (): Promise<number> => {
  const supabase = await createClient();
  const today = todayInTokyo();
  const since = new Date(Date.now() - 100 * DAY_MS).toISOString(); // 直近100日分だけ見る

  const { data, error } = await supabase.from("expenses").select("created_at").gte("created_at", since);
  if (error) {
    throw new Error(`記録を読み込めませんでした：${error.message}`);
  }

  // 記録した日（日本時間）の一覧
  const recordedDays = new Set(
    data.map((row) =>
      new Date(row.created_at).toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" }),
    ),
  );

  let day = recordedDays.has(today) ? today : previousDay(today);
  let streak = 0;
  while (recordedDays.has(day)) {
    streak += 1;
    day = previousDay(day);
  }
  return streak;
});
