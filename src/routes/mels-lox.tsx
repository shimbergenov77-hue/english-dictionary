import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";

export const Route = createFileRoute("/mels-lox")({
  component: MelsLoxPage,
});

function MelsLoxPage() {
  return (
    <AppShell>
      <section className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
        <h1 className="font-display text-3xl font-bold text-slate-900">Mels lox</h1>
        <p className="mt-5 text-xl font-semibold text-indigo-700">
          Мелс, сегодня ты не в форме.
        </p>
      </section>
    </AppShell>
  );
}
