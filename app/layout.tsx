import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "シンプル家計簿",
  description: "家計簿が続かない人のための、少ない入力で使いすぎが分かる家計簿",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ja" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-zinc-50 text-zinc-900">{children}</body>
    </html>
  );
}
