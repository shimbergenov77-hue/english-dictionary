import { Link, useRouterState } from "@tanstack/react-router";
import { BookOpen, Languages, Layers, Mic, Newspaper, Smile, Gamepad2 } from "lucide-react";
import type { ReactNode } from "react";

const NAV = [
  { to: "/", label: "Словарь", icon: BookOpen },
  { to: "/cards", label: "Карточки", icon: Layers },
  { to: "/translator", label: "Переводчик", icon: Languages },
  { to: "/reading", label: "Reading", icon: Newspaper },
  { to: "/speaking", label: "Speaking", icon: Mic },
  { to: "/mels-lox", label: "Mels lox", icon: Smile },
  { to: "/snake", label: "Snake", icon: Gamepad2 },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen bg-bg text-ink">
      <header className="sticky top-0 z-20 border-b border-line/80 bg-white/90 shadow-[0_4px_24px_rgba(30,41,59,0.035)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="group inline-flex items-center gap-2 font-display text-xl leading-none tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-200">
              <BookOpen size={19} aria-hidden />
            </span>
            <span>Karamatdin <span className="text-indigo-600">English</span></span>
          </Link>
          <nav aria-label="Основная навигация" className="flex flex-wrap gap-1 rounded-2xl bg-slate-50 p-1">
            {NAV.map((item) => {
              const active = item.to === "/" ? path === "/" : path.startsWith(item.to);
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`inline-flex min-h-10 items-center gap-2 rounded-xl px-3 text-sm font-semibold transition-colors ${
                    active
                      ? "bg-white text-indigo-700 shadow-sm ring-1 ring-slate-200/80"
                      : "text-slate-500 hover:bg-white hover:text-slate-900"
                  }`}
                >
                  <Icon size={16} aria-hidden />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-7 pb-16 sm:px-6 sm:py-9">{children}</main>
    </div>
  );
}
