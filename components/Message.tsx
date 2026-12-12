import { CATEGORY_ICONS } from "@/lib/categories";
import type { Theme } from "@/lib/themes";

type Props = {
  theme: Theme;
  streak: number; // 連続で記録した日数
  total: number; // 今月の支出合計
  budget: number | null; // 月の予算
  topCategory: string | null; // 今月いちばん多いカテゴリ
};

// 予算の使い方から、ひとことを選ぶ
function pickMessage({ theme, total, budget }: Props): string {
  const pocket = theme === "pocket";
  if (total === 0) {
    return pocket ? "きょうの おかいものを きろくしてみよう！" : "今月はまだ記録がありません。";
  }
  if (budget === null) {
    return pocket
      ? "よさんを きめると、つかいすぎに きづけるよ"
      : "予算を設定すると、使いすぎに気づきやすくなります。";
  }
  if (total > budget) {
    return pocket
      ? "よさんを こえちゃった。のこりの日は ちょっと おやすみしよう 🍃"
      : "予算を超えています。今月の残りは出費を控えめにしましょう。";
  }
  if (total >= budget * 0.8) {
    return pocket
      ? "もうすぐ よさん いっぱい！ ちょっとだけ がまんしてみよう"
      : "予算の80%を超えました。ペースに注意しましょう。";
  }
  return pocket ? "いい ちょうし！ このまま いこう ✨" : "予算内で順調です。";
}

// 連続記録とひとこと（合計カードの下に表示する）
export default function Message(props: Props) {
  const { theme, streak, topCategory } = props;
  const pocket = theme === "pocket";

  const streakText =
    streak > 0
      ? pocket
        ? `🔥 ${streak}日 れんぞくで きろく中！`
        : `${streak}日連続で記録中`
      : pocket
        ? "きょう きろくすると 1日目！"
        : "今日記録すると1日目です";

  return (
    <div className="mt-2 flex flex-col gap-1 rounded-ctl bg-soft px-4 py-3 text-sm">
      <p className="font-bold">{streakText}</p>
      <p>{pickMessage(props)}</p>
      {topCategory && (
        <p className="text-muted">
          {pocket
            ? `こんげつは ${CATEGORY_ICONS[topCategory] ?? ""} ${topCategory} が いちばん おおいよ`
            : `最も多いカテゴリ：${topCategory}`}
        </p>
      )}
    </div>
  );
}
