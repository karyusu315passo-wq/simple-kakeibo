// テーマの一覧と、テーマごとの言葉
// 色や形は app/globals.css の [data-theme="..."] で決めている
// テーマの値は supabase/schema.sql の user_settings の check 制約と同じにすること

export const THEMES = [
  { id: "pocket", name: "ぽけっと", description: "かわいくて、子どもでも使いやすい" },
  { id: "mono", name: "モノトーン", description: "シンプルで大人っぽい" },
] as const;

export type Theme = (typeof THEMES)[number]["id"];

export const DEFAULT_THEME: Theme = "pocket";

export function isTheme(value: unknown): value is Theme {
  return THEMES.some((t) => t.id === value);
}

// 画面に出す言葉（ぽけっとは、ひらがな多めでやさしく）
export const WORDS = {
  pocket: {
    settings: "せってい",
    logout: "ログアウト",
    loggedIn: "でログイン中",
    spentThisMonth: "こんげつ つかったお金",
    budget: "よさん",
    remaining: (yen: string) => `あと ${yen} つかえるよ！`,
    over: (yen: string) => `${yen} オーバーしちゃった…`,
    setBudget: "よさんを きめると、あといくら つかえるか わかるよ",
    categoryTitle: "なにに つかった？",
    categoryEmpty: "おかねを きろくすると、ここに グラフが でるよ",
    addTitle: "おかねを きろくする",
    listTitle: "こんげつの きろく",
    listEmpty: "まだ きろくが ないよ。さいしょの 1こを いれてみよう！",
    date: "ひにち",
    amount: "きんがく（円）",
    category: "しゅるい",
    memo: "メモ（なくてもOK）",
    add: "きろくする！",
    adding: "きろく中…",
    delete: "けす",
    deleting: "けしています…",
    confirmDelete: (label: string) => `${label} を けしますか？`,
  },
  mono: {
    settings: "設定",
    logout: "ログアウト",
    loggedIn: "でログイン中",
    spentThisMonth: "今月の支出",
    budget: "予算",
    remaining: (yen: string) => `残り ${yen}`,
    over: (yen: string) => `予算オーバー ${yen}`,
    setBudget: "予算を設定すると、残り金額が表示されます",
    categoryTitle: "カテゴリ別",
    categoryEmpty: "支出を追加すると、カテゴリ別のグラフが表示されます。",
    addTitle: "支出を追加",
    listTitle: "今月の支出",
    listEmpty: "今月の支出はまだありません。",
    date: "日付",
    amount: "金額（円）",
    category: "カテゴリ",
    memo: "メモ（任意）",
    add: "追加する",
    adding: "追加中…",
    delete: "削除",
    deleting: "削除中…",
    confirmDelete: (label: string) => `${label} を削除しますか？`,
  },
} satisfies Record<Theme, Record<string, unknown>>;

export type Words = (typeof WORDS)[Theme];
