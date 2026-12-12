import { getTheme } from "@/lib/settings";

// 自分が選んだテーマで、中身を包む
// （テーマはログイン情報から決まるので、使うときは Suspense の中に置く）
export default async function ThemeScope({ children }: { children: React.ReactNode }) {
  const theme = await getTheme();
  return (
    <div data-theme={theme} className="theme-root flex flex-col">
      {children}
    </div>
  );
}

// テーマを読み込んでいる間に出す、ページ全体の仮表示
export function PageLoading() {
  return <div className="flex-1 bg-white" aria-busy="true" />;
}
