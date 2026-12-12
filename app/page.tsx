import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import { logout } from "./login/actions";

// ログイン中のユーザーを表示する部分
// クッキー（ログイン情報）を読むので、Suspense の中に置いて後から表示する
async function UserBar() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const email = data?.claims?.email ?? "";

  return (
    <div className="flex items-center justify-between text-sm text-zinc-600">
      <span>{email} でログイン中</span>
      <form action={logout}>
        <button type="submit" className="text-blue-600 underline">
          ログアウト
        </button>
      </form>
    </div>
  );
}

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-xl flex-1 px-4 py-8">
      <h1 className="mb-4 text-2xl font-bold">シンプル家計簿</h1>
      <Suspense fallback={<p className="text-sm text-zinc-400">読み込み中…</p>}>
        <UserBar />
      </Suspense>
    </main>
  );
}
