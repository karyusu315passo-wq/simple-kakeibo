import { THEMES, type Theme } from "@/lib/themes";
import { saveTheme } from "./actions";

// テーマの見本（そのテーマの色で小さく表示する）
function Preview({ id }: { id: Theme }) {
  return (
    <div data-theme={id} className="theme-root rounded-card p-3" aria-hidden="true">
      <div className="card flex flex-col gap-1.5 !p-3">
        <span className="text-xs text-muted">{id === "pocket" ? "こんげつ つかったお金" : "今月の支出"}</span>
        <span className="text-lg font-bold">12,300円</span>
        <div className="h-2 rounded-full bg-soft">
          <div className="h-full w-2/3 rounded-full bg-bar" />
        </div>
      </div>
    </div>
  );
}

// テーマを選ぶ部分。カードを押すと、そのテーマで保存する
export default function ThemePicker({ current }: { current: Theme }) {
  return (
    <form action={saveTheme} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
      {THEMES.map((t) => {
        const selected = t.id === current;
        return (
          <button
            key={t.id}
            type="submit"
            name="theme"
            value={t.id}
            aria-pressed={selected}
            className={`flex flex-col gap-2 rounded-card border-2 p-2 text-left ${
              selected ? "border-primary" : "border-line hover:border-muted"
            }`}
          >
            <Preview id={t.id} />
            <span className="px-1 font-bold">
              {selected && "✓ "}
              {t.name}
            </span>
            <span className="px-1 text-xs text-muted">{t.description}</span>
          </button>
        );
      })}
    </form>
  );
}
