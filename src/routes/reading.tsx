import { createFileRoute } from "@tanstack/react-router";
import { ExternalLink, BookOpenCheck, Clock3 } from "lucide-react";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/reading")({ component: ReadingPage });

const PARTS = [
  {
    part: 1,
    questions: "1–6",
    task: "Заполнить пропуски в коротком тексте одним словом.",
    detail: "6 вопросов",
  },
  {
    part: 2,
    questions: "7–14",
    task: "Соотнести короткие объявления или тексты с утверждениями.",
    detail: "8 вопросов · 2 варианта лишние",
  },
  {
    part: 3,
    questions: "15–20",
    task: "Подобрать заголовки к абзацам большого текста.",
    detail: "6 вопросов · заголовков больше, чем абзацев",
  },
  {
    part: 4,
    questions: "21–29",
    task: "Сначала вопросы с выбором ответа, затем TRUE / FALSE / NOT GIVEN.",
    detail: "9 вопросов",
  },
  {
    part: 5,
    questions: "30–35",
    task: "Заполнить пропуски в кратком изложении и ответить на вопросы с выбором.",
    detail: "6 вопросов",
  },
];

function ReadingPage() {
  return (
    <AppShell>
      <p className="text-sm font-semibold uppercase tracking-wide text-teal">UzBMB · Multilevel Reading</p>
      <h1 className="mt-1 font-display text-4xl">Reading practice</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Формат национального Multilevel: 5 частей, 35 вопросов и 60 минут на весь раздел.
        Здесь больше нет придуманных IELTS-текстов или самостоятельно составленных ключей.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <div className="inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-3 text-sm font-semibold ring-1 ring-line">
          <BookOpenCheck size={18} className="text-teal" aria-hidden />
          35 вопросов
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl bg-surface px-4 py-3 text-sm font-semibold ring-1 ring-line">
          <Clock3 size={18} className="text-teal" aria-hidden />
          60 минут
        </div>
      </div>

      <section className="mt-6 grid gap-3 sm:grid-cols-2">
        {PARTS.map((item) => (
          <article key={item.part} className="rounded-2xl border border-line bg-surface p-5">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-2xl">Part {item.part}</h2>
              <span className="rounded-lg bg-teal-soft px-3 py-1 text-sm font-bold text-teal-deep">
                Q{item.questions}
              </span>
            </div>
            <p className="mt-3 leading-relaxed">{item.task}</p>
            <p className="mt-2 text-sm text-muted">{item.detail}</p>
          </article>
        ))}
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-surface p-5">
        <h2 className="font-display text-2xl">Проверенные источники</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Для реальных заданий и ответов переходи к опубликованным материалам источников.
          Мы не перепечатываем тексты и answer keys в этот сайт, чтобы не подменять оригинал
          пересказом или непроверенными ответами.
        </p>
        <div className="mt-4 flex flex-col gap-3">
          <a
            href="https://uzbmb.uz/page/test_namunalari"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:bg-bg"
          >
            <span>UZBMB — официальные образцы тестов</span>
            <ExternalLink size={17} aria-hidden />
          </a>
          <a
            href="https://multitest.uz/cefr-reading-mock-test"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-between gap-3 rounded-xl border border-line px-4 font-semibold hover:bg-bg"
          >
            <span>MultiTest — Reading mock tests</span>
            <ExternalLink size={17} aria-hidden />
          </a>
        </div>
        <p className="mt-3 text-xs text-muted">
          UZBMB — официальный источник образцов. MultiTest — сторонняя тренировочная платформа,
          а не экзаменационный орган; сверяй формат с официальным образцом.
        </p>
      </section>
    </AppShell>
  );
}
