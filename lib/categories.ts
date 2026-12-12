// 支出のカテゴリ（supabase/schema.sql の check 制約と同じ6種類にすること）
export const CATEGORIES = ["食費", "日用品", "交通費", "娯楽", "交際費", "その他"] as const;

export type Category = (typeof CATEGORIES)[number];

// カテゴリの絵文字（テーマ「ぽけっと」で表示する）
export const CATEGORY_ICONS: Record<string, string> = {
  食費: "🍙",
  日用品: "🧻",
  交通費: "🚃",
  娯楽: "🎮",
  交際費: "🎁",
  その他: "📦",
};
