// 日本時間での「今日」と「今月」を扱う関数
// サーバー（Vercel）は日本時間とは限らないので、Asia/Tokyo を指定して計算する

// 今日の日付を "YYYY-MM-DD" で返す（例："2026-12-12"）
export function todayInTokyo(): string {
  // sv-SE（スウェーデン語）は日付を "YYYY-MM-DD" の形で表示するので、それを利用している
  return new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Tokyo" });
}

// 今月の初日と末日を "YYYY-MM-DD" で返す
export function currentMonthRange(): { start: string; end: string; label: string } {
  const [year, month] = todayInTokyo().split("-").map(Number);
  const lastDay = new Date(year, month, 0).getDate(); // 翌月の0日目 = 今月の末日
  const mm = String(month).padStart(2, "0");
  return {
    start: `${year}-${mm}-01`,
    end: `${year}-${mm}-${String(lastDay).padStart(2, "0")}`,
    label: `${year}年${month}月`,
  };
}
