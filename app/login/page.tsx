import LoginForm from "./LoginForm";

export default function LoginPage() {
  return (
    <main className="mx-auto w-full max-w-sm flex-1 px-4 py-16">
      <h1 className="mb-2 text-center text-2xl font-bold">シンプル家計簿</h1>
      <p className="mb-8 text-center text-sm text-zinc-600">
        少ない入力で、使いすぎが一目で分かる家計簿
      </p>
      <div className="rounded-lg bg-white p-6 shadow">
        <LoginForm />
      </div>
    </main>
  );
}
