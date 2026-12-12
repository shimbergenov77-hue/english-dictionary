import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Volume2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { Recorder } from "@/components/recorder";
import { PART1, type SpeakItem } from "@/data/speaking";
import { PART2 } from "@/data/speaking-p2";
import { PART2B } from "@/data/speaking-p2b";
import { PART3 } from "@/data/speaking-p3";
import { speakEnglish } from "@/lib/speak";

export const Route = createFileRoute("/speaking")({ component: SpeakingPage });

const BANKS: { id: number; label: string; hint: string; items: SpeakItem[]; max: number }[] = [
  {
    id: 1,
    label: "Part 1",
    hint: "Короткие вопросы о себе. Ответь в 3–5 предложениях, потом сверься с примером C1.",
    items: PART1,
    max: 60,
  },
  {
    id: 2,
    label: "Part 2",
    hint: "Карточка: минута на подготовку и до двух минут связной речи.",
    items: [...PART2, ...PART2B],
    max: 120,
  },
  {
    id: 3,
    label: "Part 3",
    hint: "Обсуждение. Нужны причина, пример и оговорка, не одно предложение.",
    items: PART3,
    max: 90,
  },
];

function SpeakingPage() {
  const [part, setPart] = useState(0);
  const [index, setIndex] = useState(0);
  const [showSample, setShowSample] = useState(false);
  const [query, setQuery] = useState("");
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [feedback, setFeedback] = useState<any>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState("");
  const [history, setHistory] = useState<any[]>([]);
  const bank = BANKS[part];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return bank.items.map((item, i) => ({ item, i }));
    return bank.items
      .map((item, i) => ({ item, i }))
      .filter(({ item }) => `${item.topic} ${item.prompt}`.toLowerCase().includes(q));
  }, [bank, query]);

  const safeFilteredIndex = Math.min(index, Math.max(filtered.length - 1, 0));
  const current = filtered[safeFilteredIndex];

  useEffect(() => {
    setShowSample(false);
  }, [part, safeFilteredIndex, query]);

  useEffect(() => {
    try {
      setHistory(JSON.parse(localStorage.getItem("speaking-feedback-history") || "[]"));
    } catch {
      setHistory([]);
    }
  }, []);

  async function analyzeAnswer() {
    if (!audioBlob || !current) return;
    setAnalyzing(true);
    setAnalysisError("");
    setFeedback(null);
    try {
      const form = new FormData();
      form.append("audio", audioBlob, "speaking-answer.webm");
      form.append("prompt", spokenPrompt(current.item));
      form.append("part", bank.label);
      const response = await fetch("/api/speaking-feedback", { method: "POST", body: form });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Не удалось проанализировать ответ.");
      setFeedback(data);
      const entry = { ...data, prompt: current.item.prompt, part: bank.label, date: new Date().toISOString() };
      setHistory((prev) => {
        const next = [entry, ...prev].slice(0, 20);
        localStorage.setItem("speaking-feedback-history", JSON.stringify(next));
        return next;
      });
    } catch (error) {
      setAnalysisError(error instanceof Error ? error.message : "Ошибка анализа.");
    } finally {
      setAnalyzing(false);
    }
  }

  function changePart(next: number) {
    setPart(next);
    setIndex(0);
    setQuery("");
    setShowSample(false);
  }

  function move(delta: number) {
    if (!filtered.length) return;
    setIndex((i) => {
      const cur = Math.min(i, filtered.length - 1);
      return (cur + delta + filtered.length) % filtered.length;
    });
  }

  return (
    <AppShell>
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">CEFR / Multilevel Speaking</p>
      <h1 className="mt-1 font-display text-4xl">AI Speaking Examiner</h1>
      <p className="mt-2 max-w-2xl text-muted">{bank.hint}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {BANKS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => changePart(i)}
            className={`min-h-11 rounded-full px-4 text-sm font-semibold ${
              i === part ? "bg-teal text-surface" : "bg-surface text-muted ring-1 ring-line"
            }`}
          >
            {item.label}
            <span className="ml-2 text-xs opacity-80">{item.items.length}</span>
          </button>
        ))}
      </div>

      <label className="mt-4 block">
        <span className="sr-only">Поиск вопроса</span>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          placeholder="Найти вопрос или тему"
          className="min-h-12 w-full rounded-2xl border border-line bg-surface px-4 outline-none"
        />
      </label>

      {current ? (
        <div className="mt-4 space-y-4">
          <p className="text-sm text-muted">
            {safeFilteredIndex + 1} / {filtered.length}
            {query ? ` · всего в части ${bank.items.length}` : ""}
          </p>
          <article className="rounded-3xl border border-line bg-surface p-5 sm:p-7">
            <p className="text-sm font-semibold text-teal">{current.item.topic}</p>
            <h2 className="mt-2 font-display text-3xl leading-tight">{current.item.prompt}</h2>
            {current.item.points && (
              <ul className="mt-4 list-disc space-y-1 pl-5 text-muted">
                {current.item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => speakEnglish(spokenPrompt(current.item))}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-semibold"
              >
                <Volume2 size={16} aria-hidden />
                Прослушать вопрос
              </button>
              <button
                type="button"
                onClick={() => setShowSample((v) => !v)}
                className="inline-flex min-h-11 items-center rounded-full bg-teal-soft px-4 text-sm font-semibold text-teal-deep"
              >
                {showSample ? "Скрыть пример" : "Пример ответа C1"}
              </button>
            </div>
            {part === 1 && <PrepTimer />}
          </article>

          {showSample && (
            <section className="rounded-2xl border border-teal bg-teal-soft p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold text-teal-deep">Пример уровня C1</h3>
                <button
                  type="button"
                  onClick={() => speakEnglish(current.item.sample)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-3 text-sm font-semibold"
                >
                  <Volume2 size={16} aria-hidden />
                  Прослушать пример
                </button>
              </div>
              <p className="mt-3 leading-relaxed">{current.item.sample}</p>
            </section>
          )}

          <Recorder resetKey={current.item.id} maxSeconds={bank.max} onComplete={(blob) => { setAudioBlob(blob); setFeedback(null); setAnalysisError(""); }} />\n          <section className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-5">\n            <div className="flex flex-wrap items-center justify-between gap-2">\n              <div><h3 className="font-semibold text-indigo-900">AI Speaking Feedback</h3><p className="mt-1 text-sm text-slate-600">Запиши ответ, затем отправь его на анализ.</p></div>\n              <button type="button" disabled={!audioBlob || analyzing} onClick={analyzeAnswer} className="min-h-11 rounded-full bg-indigo-600 px-5 font-semibold text-white disabled:opacity-50">{analyzing ? "Анализирую…" : "Получить AI feedback"}</button>\n            </div>\n            {analysisError && <p className="mt-3 text-sm font-semibold text-red-700">{analysisError}</p>}\n            {feedback && <div className="mt-4 space-y-4">\n              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[["CEFR", feedback.cefr],["Fluency", feedback.scores?.fluency],["Vocabulary", feedback.scores?.vocabulary],["Grammar", feedback.scores?.grammar]].map(([label,value]) => <div key={String(label)} className="rounded-xl bg-white p-3"><p className="text-xs text-slate-500">{label}</p><p className="text-xl font-bold text-indigo-800">{String(value ?? "—")}</p></div>)}</div>\n              <div className="rounded-xl bg-white p-4"><h4 className="font-semibold">Транскрипция</h4><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{feedback.transcript}</p></div>\n              <div className="rounded-xl bg-white p-4"><h4 className="font-semibold">Общая оценка</h4><p className="mt-2 text-sm">{feedback.overall}</p></div>\n              <div className="rounded-xl bg-white p-4"><h4 className="font-semibold">Ошибки и исправления</h4>{(feedback.mistakes || []).map((m:any,i:number) => <p key={i} className="mt-2 text-sm"><span className="font-semibold text-red-700">{m.original}</span> → <span className="font-semibold text-emerald-700">{m.correction}</span><br/><span className="text-slate-600">{m.explanation}</span></p>)}</div>\n              <div className="rounded-xl bg-white p-4"><h4 className="font-semibold">Улучшенный ответ</h4><p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed">{feedback.improved_answer}</p></div>\n              <div className="rounded-xl bg-white p-4"><h4 className="font-semibold">Что улучшить дальше</h4><ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{(feedback.recommendations || []).map((x:string,i:number)=><li key={i}>{x}</li>)}</ul></div>\n              <p className="text-xs text-slate-500">Pronunciation: автоматическая транскрипция не позволяет надёжно оценить произношение и интонацию. Эта оценка не включена в балл.</p>\n            </div>}\n          </section>\n          {history.length > 0 && <section className="rounded-2xl border border-line bg-surface p-4"><h3 className="font-semibold">История попыток</h3><div className="mt-2 space-y-2">{history.slice(0,5).map((entry:any,i:number)=><div key={`${entry.date}-${i}`} className="flex items-center justify-between gap-3 rounded-xl bg-bg p-3 text-sm"><span className="min-w-0 truncate">{entry.part} · {entry.prompt}</span><span className="shrink-0 font-bold text-indigo-700">{entry.cefr}</span></div>)}</div></section>}

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => move(-1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 font-semibold"
            >
              <ChevronLeft size={18} aria-hidden /> Предыдущий
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 font-semibold"
            >
              Следующий <ChevronRight size={18} aria-hidden />
            </button>
          </div>
        </div>
      ) : (
        <p className="mt-6 text-muted">Ничего не найдено. Попробуй другое слово.</p>
      )}
    </AppShell>
  );
}

function spokenPrompt(item: SpeakItem) {
  if (!item.points?.length) return item.prompt;
  return `${item.prompt} You should say: ${item.points.join(". ")}`;
}

function PrepTimer() {
  const [left, setLeft] = useState<number | null>(null);

  useEffect(() => {
    if (left === null) return;
    if (left <= 0) return;
    const id = window.setTimeout(() => setLeft(left - 1), 1000);
    return () => window.clearTimeout(id);
  }, [left]);

  return (
    <div className="mt-4 flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => setLeft(60)}
        className="inline-flex min-h-11 items-center rounded-full bg-ink px-4 text-sm font-semibold text-surface"
      >
        Таймер подготовки 60 с
      </button>
      {left !== null && (
        <span className="font-display text-2xl">{left === 0 ? "Говори" : `${left} с`}</span>
      )}
    </div>
  );
}
