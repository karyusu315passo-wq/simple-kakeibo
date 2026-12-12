import type { Metadata } from "next";
import { Zen_Maru_Gothic } from "next/font/google";
import "./globals.css";

// テーマ「ぽけっと」で使う、丸みのある書体
// 日本語の文字は数が多いので、先読み（preload）はしない
const maru = Zen_Maru_Gothic({
  weight: ["500", "700"],
  preload: false,
  display: "swap",
  variable: "--font-maru",
});

export const metadata: Metadata = {
  title: "シンプル家計簿",
  description: "家計簿が続かない人のための、少ない入力で使いすぎが分かる家計簿",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className={`${maru.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
