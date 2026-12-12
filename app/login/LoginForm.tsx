"use client";

import { useActionState, useState } from "react";
import { login, signup } from "./actions";

// ログインと新規登録を切り替えられるフォーム
export default function LoginForm() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [loginState, loginAction, loginPending] = useActionState(login, null);
  const [signupState, signupAction, signupPending] = useActionState(signup, null);

  const isLogin = mode === "login";
  const state = isLogin ? loginState : signupState;
  const pending = isLogin ? loginPending : signupPending;

  return (
    <form action={isLogin ? loginAction : signupAction} className="flex flex-col gap-4">
      <label className="flex flex-col gap-1 text-sm">
        メールアドレス
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className="rounded border border-zinc-300 px-3 py-2 text-base"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        パスワード（6文字以上）
        <input
          type="password"
          name="password"
          required
          minLength={6}
          autoComplete={isLogin ? "current-password" : "new-password"}
          className="rounded border border-zinc-300 px-3 py-2 text-base"
        />
      </label>

      {state?.error && <p className="text-sm text-red-600">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-blue-600 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
      >
        {pending ? "送信中…" : isLogin ? "ログイン" : "新規登録"}
      </button>

      <button
        type="button"
        onClick={() => setMode(isLogin ? "signup" : "login")}
        className="text-sm text-blue-600 underline"
      >
        {isLogin ? "はじめての方は新規登録" : "登録済みの方はログイン"}
      </button>
    </form>
  );
}
