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
      <label className="flex flex-col gap-1 text-sm text-muted">
        メールアドレス
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          className="field"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm text-muted">
        パスワード（6文字以上）
        <input
          type="password"
          name="password"
          required
          minLength={6}
          autoComplete={isLogin ? "current-password" : "new-password"}
          className="field"
        />
      </label>

      {state?.error && <p className="text-sm text-bad">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="btn-primary"
      >
        {pending ? "送信中…" : isLogin ? "ログイン" : "新規登録"}
      </button>

      <button
        type="button"
        onClick={() => setMode(isLogin ? "signup" : "login")}
        className="link text-sm"
      >
        {isLogin ? "はじめての方は新規登録" : "登録済みの方はログイン"}
      </button>
    </form>
  );
}
