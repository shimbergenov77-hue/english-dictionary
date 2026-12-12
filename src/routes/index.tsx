import { createFileRoute } from "@tanstack/react-router";
import { Search, Volume2, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { LEVELS, VOCAB, type Vocab } from "@/data/vocab";
import { speakEnglish } from "@/lib/speak";

export const Route = createFileRoute("/")({ component: DictionaryPage });

function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState<(typeof LEVELS)[number]>("all");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOCAB.filter((item) => {
      if (level !== "all" && item.level !== level) return false;
      if (!q) return true;
      return (
        item.word.toLowerCase().includes(q) ||
        item.translation.toLowerCase().includes(q) ||
        item.example.toLowerCase().includes(q)
      );
    });
  }, [query, level]);

  return (
    <AppShell>
      <section className="relative overflow-hidden rounded-[2rem] border border-indigo-100 bg-gradient-to-br from-indigo-50 via-white to-sky-50 px-5 py-7 sm:px-8 sm:py-9">
        <div className="pointer-events-none absolute -right-10 -top-16 size-56 rounded-full bg-indigo-200/30 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">
            <Sparkles size={14} aria-hidden /> English learning space
          </span>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-slate-900 sm:text-5xl">
            Слова, которые расширяют твой английский
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Изучай лексику от A2 до C2, слушай произношение и закрепляй новые слова на практике.
          </p>
          <div className="mt-5 inline-flex items-center rounded-xl bg-white/90 px-3 py-2 text-sm font-semibold text-indigo-700 shadow-sm ring-1 ring-indigo-100">
            Всего в словаре: {VOCAB.length} слов
          </div>
        </div>
      </section>

      <section className="mt-7">
        <label className="flex min-h-14 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 shadow-sm shadow-slate-100 transition focus-within:border-indigo-300 focus-within:ring-4 focus-within:ring-indigo-50">
          <Search size={20} className="shrink-0 text-indigo-500" aria-hidden />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Найти слово, перевод или пример..."
            className="w-full bg-transparent py-3 text-[15px] text-slate-800 outline-none"
          />
          <span className="hidden rounded-lg bg-slate-100 px-2 py-1 text-xs text-slate-500 sm:inline">Поиск</span>
        </label>
      </section>

      <div className="mt-5 flex flex-wrap gap-2">
        {LEVELS.map((item) => {
          const selected = level === item;
          const colors: Record<string, string> = {
            all: "bg-slate-100 text-slate-700 hover:bg-slate-200",
            A2: "bg-emerald-50 text-emerald-700 hover:bg-emerald-100",
            B1: "bg-sky-50 text-sky-700 hover:bg-sky-100",
            B2: "bg-violet-50 text-violet-700 hover:bg-violet-100",
            C1: "bg-amber-50 text-amber-700 hover:bg-amber-100",
            C2: "bg-rose-50 text-rose-700 hover:bg-rose-100",
          };
          return (
            <button
              key={item}
              type="button"
              onClick={() => setLevel(item)}
              aria-pressed={selected}
              className={`min-h-10 rounded-xl px-4 text-sm font-bold transition-all ${
                selected ? "bg-indigo-600 text-white shadow-md shadow-indigo-200 ring-2 ring-indigo-200 ring-offset-2" : colors[item]
              }`}
            >
              {item === "all" ? "Все уровни" : item}
            </button>
          );
        })}
      </div>

      <div className="mt-7 flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl text-slate-900">Словарь</h2>
        <p className="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold tabular-nums text-slate-600">{items.length} слов</p>
      </div>
      {items.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {items.map((item) => (
            <WordCard key={item.word} item={item} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
          <Search className="mx-auto text-slate-400" size={28} aria-hidden />
          <p className="mt-3 font-semibold text-slate-700">Ничего не найдено</p>
          <p className="mt-1 text-sm text-slate-500">Попробуй изменить запрос или выбрать другой уровень.</p>
        </div>
      )}
    </AppShell>
  );
}

function WordCard({ item }: { item: Vocab }) {
  const levelColors: Record<string, string> = {
    A2: "bg-emerald-50 text-emerald-700 ring-emerald-100",
    B1: "bg-sky-50 text-sky-700 ring-sky-100",
    B2: "bg-violet-50 text-violet-700 ring-violet-100",
    C1: "bg-amber-50 text-amber-700 ring-amber-100",
    C2: "bg-rose-50 text-rose-700 ring-rose-100",
  };

  return (
    <article className="word-card rounded-2xl border border-slate-200/90 bg-white p-5 shadow-[0_3px_14px_rgba(30,41,59,0.035)]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="break-words font-display text-2xl text-slate-900">{item.word}</h3>
          <p className="mt-0.5 text-sm text-slate-400">{item.phonetic}</p>
        </div>
        <span className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-extrabold ring-1 ${levelColors[item.level] ?? "bg-slate-100 text-slate-700 ring-slate-200"}`}>
          {item.level}
        </span>
      </div>
      <p className="mt-4 font-bold text-indigo-700">{item.translation}</p>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.example}</p>
      <button
        type="button"
        onClick={() => speakEnglish(item.word)}
        className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-indigo-50 px-3.5 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-indigo-100"
      >
        <Volume2 size={16} aria-hidden />
        Произнести
      </button>
    </article>
  );
}
