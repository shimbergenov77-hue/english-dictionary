import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { AppShell } from "@/components/app-shell";
import { READING_MOCKS, type ReadingMock, type ReadingQuestion } from "@/data/reading-mocks";

export const Route = createFileRoute("/reading")({ component: ReadingPage });

const PART_TIME: Record<number, string> = { 1: "8 min", 2: "10 min", 3: "12 min", 4: "15 min", 5: "15 min" };

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/[’‘]/g, "'").replace(/[.!?]+$/g, "").replace(/\s+/g, " ");
}

function isCorrect(question: ReadingQuestion, value: string | undefined) {
  if (!value) return false;
  const accepted = [question.answer, ...(question.accepted ?? [])];
  return accepted.some((answer) => normalize(answer) === normalize(value));
}

function ReadingPage() {
  const [selectedMockId, setSelectedMockId] = useState(READING_MOCKS[0].id);
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60 * 60);
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const mock = READING_MOCKS.find((item) => item.id === selectedMockId) ?? READING_MOCKS[0];
  const allQuestions = useMemo(() => mock.parts.flatMap((part) => part.questions), [mock]);
  const answeredCount = allQuestions.filter((question) => Boolean(answers[question.id]?.trim())).length;
  const score = allQuestions.filter((question) => isCorrect(question, answers[question.id])).length;
  const percent = Math.round((answeredCount / allQuestions.length) * 100);

  useEffect(() => {
    if (!started || submitted) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((current) => Math.max(0, current - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [started, submitted]);

  useEffect(() => {
    if (started && secondsLeft === 0 && !submitted) setSubmitted(true);
  }, [secondsLeft, started, submitted]);

  function chooseMock(id: string) {
    setSelectedMockId(id);
    setStarted(false);
    setSubmitted(false);
    setSecondsLeft(60 * 60);
    setAnswers({});
  }

  function startTest() {
    setAnswers({});
    setSecondsLeft(60 * 60);
    setSubmitted(false);
    setStarted(true);
  }

  function updateAnswer(id: string, value: string) {
    setAnswers((current) => ({ ...current, [id]: value }));
  }

  function renderOptions(question: ReadingQuestion, activeMock: ReadingMock) {
    return (question.options ?? []).map((option) => {
      if (question.kind === "match" && option.length === 1) {
        const item = activeMock.parts.find((part) => part.items)?.items?.find((entry) => entry.label.startsWith(option + "."));
        return { value: option, label: item ? option + " — " + item.label.replace(/^[A-J]\.\s*/, "") : option };
      }
      return { value: option, label: option };
    });
  }

  const timerLabel = `${String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:${String(secondsLeft % 60).padStart(2, "0")}`;

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-600">UZBMB · Multilevel</p>
          <h1 className="mt-1 font-display text-4xl text-slate-900">Reading Mock Tests</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
            Two complete practice tests based on the uploaded mock papers. Each test has five parts and 35 questions.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700">
          <span className="text-indigo-600">60:00</span> total time
        </div>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-2" role="tablist" aria-label="Choose mock test">
        {READING_MOCKS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={selectedMockId === item.id}
            onClick={() => chooseMock(item.id)}
            className={`min-h-12 rounded-xl px-3 text-sm font-bold transition ${selectedMockId === item.id ? "bg-indigo-600 text-white shadow-md shadow-indigo-100" : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
          >
            {item.title}
          </button>
        ))}
        <button type="button" disabled className="min-h-12 cursor-not-allowed rounded-xl border border-dashed border-slate-200 bg-slate-50 px-3 text-sm font-bold text-slate-400">
          Mock 3 · Soon
        </button>
      </div>

      {!started && !submitted ? (
        <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-2xl text-slate-900">{mock.title}</h2>
              <p className="mt-1 text-sm text-slate-500">5 parts · 35 questions · 60 minutes</p>
            </div>
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">Ready</span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            The timer starts when you press Start test. Your answers are checked only after submission. The test will be submitted automatically when the timer reaches zero.
          </p>
          <button type="button" onClick={startTest} className="mt-5 min-h-12 w-full rounded-xl bg-indigo-600 px-5 font-bold text-white transition hover:bg-indigo-700 sm:w-auto">
            Start test
          </button>
        </section>
      ) : null}

      {started && !submitted ? (
        <>
          <div className="sticky top-2 z-20 mt-4 rounded-2xl border border-indigo-100 bg-white/95 p-4 shadow-lg shadow-slate-200/50 backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Time remaining</p>
                <p className={`font-display text-3xl tabular-nums ${secondsLeft <= 300 ? "text-red-600" : "text-slate-900"}`}>{timerLabel}</p>
              </div>
              <div className="min-w-36 flex-1 sm:max-w-xs">
                <div className="flex justify-between text-xs font-semibold text-slate-500">
                  <span>Answered</span><span>{answeredCount}/{allQuestions.length}</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-indigo-600 transition-all" style={{ width: percent + "%" }} />
                </div>
              </div>
            </div>
            <nav className="mt-3 flex flex-wrap gap-2" aria-label="Jump to part">
              {mock.parts.map((part) => (
                <a key={part.number} href={`#part-${part.number}`} className="rounded-lg bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-700 hover:bg-indigo-100">
                  Part {part.number}
                </a>
              ))}
            </nav>
          </div>

          <div className="mt-5 space-y-5">
            {mock.parts.map((part) => (
              <section id={`part-${part.number}`} key={part.number} className="scroll-mt-40 rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Part {part.number}</p>
                    <h2 className="mt-1 font-display text-2xl text-slate-900">{part.title}</h2>
                  </div>
                  <div className="flex flex-wrap gap-2"><span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">{part.questions.length} questions</span><span className="rounded-lg bg-amber-50 px-3 py-1 text-xs font-bold text-amber-800">Suggested: {PART_TIME[part.number]}</span></div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{part.instructions}</p>

                {part.items ? (
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {part.items.map((item) => (
                      <article key={item.label} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                        <h3 className="text-sm font-bold text-slate-800">{item.label}</h3>
                        <p className="mt-1 whitespace-pre-line text-sm leading-relaxed text-slate-600">{item.text}</p>
                      </article>
                    ))}
                  </div>
                ) : null}

                {part.passage ? (
                  <details className="mt-4 rounded-xl border border-slate-100 bg-slate-50">
                    <summary className="cursor-pointer px-4 py-3 text-sm font-bold text-indigo-700">Read the passage / task text</summary>
                    <div className="whitespace-pre-line border-t border-slate-200 px-4 py-4 text-sm leading-7 text-slate-700">{part.passage}</div>
                  </details>
                ) : null}

                <div className="mt-4 space-y-3">
                  {part.questions.map((question) => {
                    const options = renderOptions(question, mock);
                    return (
                      <div key={question.id} className="rounded-xl border border-slate-200 p-3 sm:p-4">
                        <div className="flex flex-wrap items-start gap-2">
                          <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-xs font-extrabold text-indigo-700">{question.number}</span>
                          <p className="min-w-0 flex-1 pt-1 text-sm font-semibold leading-relaxed text-slate-800">{question.prompt}</p>
                        </div>
                        {question.kind === "text" ? (
                          <input
                            value={answers[question.id] ?? ""}
                            onChange={(event) => updateAnswer(question.id, event.target.value)}
                            placeholder="Type your answer"
                            autoComplete="off"
                            className="mt-3 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50 sm:max-w-sm"
                          />
                        ) : (
                          <select
                            value={answers[question.id] ?? ""}
                            onChange={(event) => updateAnswer(question.id, event.target.value)}
                            className="mt-3 min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-50"
                          >
                            <option value="">Select an answer</option>
                            {options.map((option) => (
                              <option key={option.value} value={option.value}>{option.label}</option>
                            ))}
                          </select>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-sm font-semibold text-amber-900">Before you submit</p>
            <p className="mt-1 text-sm text-amber-800">Answered: {answeredCount} of {allQuestions.length}. Unanswered questions will be marked incorrect.</p>
            <button type="button" onClick={() => setSubmitted(true)} className="mt-4 min-h-12 w-full rounded-xl bg-indigo-600 px-5 font-bold text-white transition hover:bg-indigo-700">
              Submit test
            </button>
          </div>
        </>
      ) : null}

      {submitted ? (
        <section className="mt-5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Test completed</p>
            <h2 className="mt-1 font-display text-3xl text-slate-900">{mock.title} · Results</h2>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <ResultStat label="Correct" value={`${score}/${allQuestions.length}`} />
              <ResultStat label="Incorrect" value={String(allQuestions.length - score)} />
              <ResultStat label="Answered" value={`${answeredCount}/${allQuestions.length}`} />
              <ResultStat label="Time left" value={timerLabel} />
            </div>
            <p className="mt-3 text-sm text-slate-600">This is a raw practice score, not an official Multilevel scaled score.</p>
            <button type="button" onClick={startTest} className="mt-4 min-h-11 rounded-xl border border-indigo-200 bg-indigo-50 px-4 text-sm font-bold text-indigo-700 hover:bg-indigo-100">
              Retake this mock
            </button>
          </div>

          <div className="mt-5 space-y-5">
            {mock.parts.map((part) => (
              <section key={part.number} className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6">
                <h3 className="font-display text-xl text-slate-900">Part {part.number} · Answer review</h3>
                <div className="mt-3 space-y-3">
                  {part.questions.map((question) => {
                    const value = answers[question.id] ?? "";
                    const correct = isCorrect(question, value);
                    return (
                      <div key={question.id} className={`rounded-xl border p-3 ${correct ? "border-emerald-200 bg-emerald-50/50" : "border-rose-200 bg-rose-50/50"}`}>
                        <div className="flex items-start gap-2">
                          <span className={`mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${correct ? "bg-emerald-100 text-emerald-700" : "bg-rose-100 text-rose-700"}`}>{correct ? "✓" : "×"}</span>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold text-slate-800">{question.number}. {question.prompt}</p>
                            <p className="mt-1 text-sm text-slate-600">Your answer: <strong>{value || "Not answered"}</strong></p>
                            {!correct ? <p className="mt-1 text-sm text-slate-800">Correct answer: <strong>{question.answer}</strong></p> : null}
                            {question.note ? <p className="mt-2 rounded-lg bg-amber-100/70 px-3 py-2 text-xs leading-relaxed text-amber-900">Source note: {question.note}</p> : null}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
          <button type="button" onClick={() => chooseMock(mock.id)} className="mt-5 min-h-12 w-full rounded-xl bg-indigo-600 px-5 font-bold text-white hover:bg-indigo-700">
            Back to mock selection
          </button>
        </section>
      ) : null}
    </AppShell>
  );
}

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-xs font-semibold text-slate-500">{label}</p>
      <p className="mt-1 font-display text-2xl tabular-nums text-slate-900">{value}</p>
    </div>
  );
}
