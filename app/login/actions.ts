"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export type AuthState = { error: string } | null;

// Supabase の英語のエラーを日本語にする
function toJapanese(message: string): string {
  if (message.includes("Invalid login credentials")) {
    return "メールアドレスかパスワードが違います。";
  }
  if (message.includes("already registered")) {
    return "このメールアドレスはすでに登録されています。ログインしてください。";
  }
  if (message.includes("Password should be")) {
    return "パスワードは6文字以上にしてください。";
  }
  if (message.includes("valid email") || message.includes("invalid format")) {
    return "メールアドレスの形式が正しくありません。";
  }
  return `エラーが発生しました：${message}`;
}

// フォームからメールアドレスとパスワードを取り出す
function readForm(formData: FormData) {
  return {
    email: String(formData.get("email") ?? "").trim(),
    password: String(formData.get("password") ?? ""),
  };
}

// ログイン
export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword(readForm(formData));
  if (error) {
    return { error: toJapanese(error.message) };
  }
  redirect("/");
}

// 新規登録（Supabase で「Confirm email」をオフにしているので、登録するとすぐログインした状態になる）
export async function signup(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp(readForm(formData));
  if (error) {
    return { error: toJapanese(error.message) };
  }
  if (!data.session) {
    return { error: "確認メールを送りました。メール内のリンクを押してからログインしてください。" };
  }
  redirect("/");
}

// ログアウト
export async function logout() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
