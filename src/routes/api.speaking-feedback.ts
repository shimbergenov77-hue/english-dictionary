import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/speaking-feedback")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const key = process.env.OPENAI_API_KEY;
          if (!key) return Response.json({ error: "AI пока не подключён: добавь OPENAI_API_KEY в секретные переменные проекта. Не вставляй ключ в исходный код." }, { status: 503 });
          const form = await request.formData();
          const audio = form.get("audio");
          const prompt = String(form.get("prompt") || "");
          const part = String(form.get("part") || "Speaking");
          if (!(audio instanceof File) || audio.size === 0) return Response.json({ error: "Сначала запиши ответ." }, { status: 400 });
          if (audio.size > 20 * 1024 * 1024) return Response.json({ error: "Запись слишком большая. Максимум 20 МБ." }, { status: 413 });
          const transcriptionForm = new FormData();
          transcriptionForm.append("file", audio, audio.name || "answer.webm");
          transcriptionForm.append("model", "whisper-1");
          transcriptionForm.append("language", "en");
          const transcriptionResponse = await fetch("https://api.openai.com/v1/audio/transcriptions", {
            method: "POST", headers: { Authorization: `Bearer ${key}` }, body: transcriptionForm,
          });
          if (!transcriptionResponse.ok) {
            const detail = await transcriptionResponse.text();
            console.error("OpenAI transcription failed", detail);
            return Response.json({ error: "Не удалось распознать аудио. Проверь API key и попробуй ещё раз." }, { status: 502 });
          }
          const transcription = await transcriptionResponse.json() as { text?: string };
          const transcript = transcription.text?.trim() || "";
          if (!transcript) return Response.json({ error: "Не удалось распознать речь. Попробуй записать ответ ещё раз." }, { status: 422 });
          const instructions = `You are a strict but fair CEFR speaking examiner. Evaluate this English speaking transcript for ${part}. Prompt: ${prompt}. Return JSON only with: cefr (A1,A2,B1,B2,C1,C2), scores object with fluency,vocabulary,grammar each as integer 0-10, overall (short honest assessment), mistakes (array of objects original,correction,explanation), improved_answer (natural C1 version preserving the speaker's ideas), recommendations (array of 3 actionable items). Score only what can be inferred from transcript. Do not claim to assess pronunciation, intonation, pace, or pauses from text. Be calibrated and do not inflate CEFR.`;
          const evaluationResponse = await fetch("https://api.openai.com/v1/chat/completions", {
            method: "POST",
            headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
            body: JSON.stringify({ model: "gpt-4o-mini", temperature: 0.2, response_format: { type: "json_object" }, messages: [{ role: "system", content: instructions }, { role: "user", content: transcript }] }),
          });
          if (!evaluationResponse.ok) {
            const detail = await evaluationResponse.text();
            console.error("OpenAI evaluation failed", detail);
            return Response.json({ error: "AI-анализ не удался. Проверь настройки API и баланс." }, { status: 502 });
          }
          const evaluation = await evaluationResponse.json() as { choices?: { message?: { content?: string } }[] };
          const content = evaluation.choices?.[0]?.message?.content;
          if (!content) return Response.json({ error: "AI вернул пустой ответ. Попробуй снова." }, { status: 502 });
          try {
            return Response.json({ ...JSON.parse(content), transcript });
          } catch {
            return Response.json({ error: "Не удалось обработать ответ AI. Попробуй снова." }, { status: 502 });
          }
        } catch (error) {
          console.error("Speaking feedback error", error);
          return Response.json({ error: "Внутренняя ошибка сервера при анализе речи." }, { status: 500 });
        }
      },
    },
  },
});
