import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

// サーバー側（ページ・Server Actions）で使う Supabase の接続を作る
// ログイン情報はクッキーに保存されている
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options),
            );
          } catch {
            // ページの表示中はクッキーを書き換えられない。
            // ログイン情報の更新は proxy.ts が行うので、ここでは無視してよい
          }
        },
      },
    },
  );
}
