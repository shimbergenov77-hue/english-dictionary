import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeftRight, Copy, Languages, LoaderCircle, RotateCcw, Volume2 } from "lucide-react";
import { useState } from "react";
import { AppShell } from "@/components/app-shell";
import { speakEnglish } from "@/lib/speak";

export const Route = createFileRoute("/translator")({ component: TranslatorPage });

const LANGUAGES = [
  { code: "auto", name: "Определить язык" },
  { code: "en", name: "Английский" },
  { code: "ru", name: "Русский" },
  { code: "uz", name: "Узбекский" },
  { code: "kaa", name: "Каракалпакский" },
  { code: "tr", name: "Турецкий" },
  { code: "de", name: "Немецкий" },
  { code: "fr", name: "Французский" },
  { code: "es", name: "Испанский" },
];

function TranslatorPage() {
  const [sourceLang, setSourceLang] = useState("auto");
  const [targetLang, setTargetLang] = useState("ru");
  const [source, setSource] = useState("");
  const [translated, setTranslated] = useState("");
  const [detected, setDetected] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function translate() {
    const text = source.trim();
    if (!text) return;
    setLoading(true);
    setError("");
    setTranslated("");
    try {
      const params = new URLSearchParams({
        client: "gtx",
        sl: sourceLang,
        tl: targetLang,
        dt: "t",
        q: text,
      });
      const response = await fetch(`https://translate.googleapis.com/translate_a/single?${params.toString()}`);
      if (!response.ok) throw new Error("Translation service is unavailable.");
      const data = await response.json();
      const result = Array.isArray(data?.[0])
        ? data[0].map((part: unknown[]) => String(part?.[0] ?? "")).join("")
        : "";
      if (!result) throw new Error("No translation was returned.");
      setTranslated(result);
      setDetected(String(data?.[2] ?? ""));
    } catch {
      setError("Не удалось выполнить перевод. Проверь подключение к интернету и попробуй ещё раз.");
    } finally {
      setLoading(false);
    }
  }

  function swapLanguages() {
    if (sourceLang === "auto") {
      setSourceLang(targetLang);
      setTargetLang("en");
    } else {
      setSourceLang(targetLang);
      setTargetLang(sourceLang);
    }
    setSource(translated);
    setTranslated(source);
    setDetected("");
  }

  async function copyTranslation() {
    if (!translated) return;
    try {
      await navigator.clipboard.writeText(translated);
    } catch {
      setError("Не удалось скопировать текст. Выдели его и скопируй вручную.");
    }
  }

  return (
    <AppShell>
      <section className="mx-auto max-w-4xl">
        <div className="mb-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
            <Languages size={14} /> Переводчик
          </span>
          <h1 className="mt-3 font-display text-4xl text-slate-900 sm:text-5xl">Переводчик</h1>
          <p className="mt-2 text-slate-600">Переводи слова, фразы и целые предложения.</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <div className="grid items-center gap-2 border-b border-slate-100 bg-slate-50/80 p-3 sm:grid-cols-[1fr_auto_1fr] sm:p-4">
            <select value={sourceLang} onChange={(e) => setSourceLang(e.target.value)} className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400">
              {LANGUAGES.map((lang) => <option key={lang.code} value={lang.code}>{lang.name}</option>)}
            </select>
            <button type="button" onClick={swapLanguages} aria-label="Поменять языки местами" className="mx-auto grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-indigo-600 transition hover:bg-indigo-50">
              <ArrowLeftRight size={18} />
            </button>
            <select value={targetLang} onChange={(e) => setTargetLang(e.target.value)} className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-semibold text-slate-700 outline-none focus:border-indigo-400">
              {LANGUAGES.filter((lang) => lang.code !== "auto").map((lang) => <option key={lang.code} value={lang.code}>{lang.name}</option>)}
            </select>
          </div>

          <div className="grid md:grid-cols-2">
            <div className="border-b border-slate-100 p-4 md:border-b-0 md:border-r sm:p-5">
              <textarea
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="Введите текст..."
                maxLength={5000}
                className="min-h-48 w-full resize-y bg-transparent text-lg leading-relaxed text-slate-800 outline-none placeholder:text-slate-300"
              />
              <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                <button type="button" onClick={() => { setSource(""); setTranslated(""); setError(""); }} className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 font-semibold hover:bg-slate-100 hover:text-slate-700">
                  <RotateCcw size={14} /> Очистить
                </button>
                <span>{source.length}/5000</span>
              </div>
            </div>
            <div className="min-h-56 bg-indigo-50/30 p-4 sm:p-5">
              <div className="min-h-48 whitespace-pre-wrap text-lg leading-relaxed text-slate-800">
                {translated || <span className="text-slate-300">Перевод появится здесь</span>}
              </div>
              {detected && sourceLang === "auto" && <p className="mt-2 text-xs text-slate-400">Определённый язык: {detected}</p>}
              {translated && (
                <div className="mt-3 flex gap-2">
                  <button type="button" onClick={copyTranslation} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100">
                    <Copy size={15} /> Копировать
                  </button>
                  {targetLang === "en" && <button type="button" onClick={() => speakEnglish(translated)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-sm font-semibold text-indigo-700 hover:bg-indigo-100"><Volume2 size={15} /> Слушать</button>}
                </div>
              )}
            </div>
          </div>
          {error && <p role="alert" className="border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700">{error}</p>}
          <div className="border-t border-slate-100 p-4">
            <button type="button" onClick={translate} disabled={!source.trim() || loading} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 font-bold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto sm:min-w-44">
              {loading ? <><LoaderCircle size={18} className="animate-spin" /> Перевожу...</> : "Перевести"}
            </button>
          </div>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-400">Перевод выполняется через онлайн-сервис Google Translate. Для работы требуется интернет.</p>
      </section>
    </AppShell>
  );
}
