import LoginForm from "./LoginForm";

// ログイン画面（まだ誰か分からないので、テーマはいつも「ぽけっと」）
export default function LoginPage() {
  return (
    <div data-theme="pocket" className="theme-root flex flex-col">
      <main className="mx-auto w-full max-w-sm flex-1 px-4 py-16">
        <p className="mb-2 text-center text-5xl" aria-hidden="true">
          🐷
        </p>
        <h1 className="mb-2 text-center text-3xl font-bold">シンプル家計簿</h1>
        <p className="mb-8 text-center text-muted">
          かんたん入力で、
          <br />
          なにに つかいすぎたか すぐわかる
        </p>
        <div className="card">
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
