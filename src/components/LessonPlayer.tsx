"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Lesson } from "@/lib/types";
import { completeLesson, loadProgress, recordAnswer, saveProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";
import { SpeakButton } from "./SpeakButton";
import { getNextLesson } from "@/data/curriculum";

type Phase = "brief" | "examples" | "drill" | "done";

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'");
}

export function LessonPlayer({ lesson }: { lesson: Lesson }) {
  const [phase, setPhase] = useState<Phase>("brief");
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [picked, setPicked] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<"idle" | "ok" | "err">("idle");
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const exercise = lesson.exercises[index];
  const next = useMemo(() => getNextLesson(lesson.id), [lesson.id]);

  function lockAnswer(value: string) {
    const ok = normalize(value) === normalize(exercise.answer);
    setFeedback(ok ? "ok" : "err");
    setScore((s) => ({ correct: s.correct + (ok ? 1 : 0), total: s.total + 1 }));
    const current = recordAnswer(loadProgress(), lesson.id, ok);
    saveProgress(current);
  }

  function advance() {
    setFeedback("idle");
    setPicked(null);
    setInput("");
    if (index + 1 >= lesson.exercises.length) {
      const state = completeLesson(loadProgress(), lesson.id, lesson.xp);
      saveProgress(state);
      setPhase("done");
      return;
    }
    setIndex((i) => i + 1);
  }

  return (
    <div className="mx-auto w-full max-w-3xl px-5 pb-20">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="hud text-[11px] text-teal-200/70">
            Lição {String(lesson.index).padStart(2, "0")} · {lesson.minutes} min · {lesson.xp} XP
          </p>
          <h1 className="display mt-2 text-4xl font-semibold tracking-tight">{lesson.title}</h1>
          <p className="mt-2 text-white/60">{lesson.subtitle}</p>
        </div>
        <div className="glass hidden rounded-2xl px-4 py-3 text-right sm:block">
          <p className="hud text-[10px] text-white/40">fase</p>
          <p className="mt-1 text-sm text-teal-100">
            {phase === "brief" && "Briefing"}
            {phase === "examples" && "Exemplos"}
            {phase === "drill" && `Drill ${index + 1}/${lesson.exercises.length}`}
            {phase === "done" && "Concluído"}
          </p>
        </div>
      </div>

      {phase === "brief" && (
        <section className="glass rounded-3xl p-7">
          <p className="hud text-[11px] text-teal-200/70">Briefing</p>
          <div className="mt-5 space-y-4 text-lg leading-8 text-white/80">
            {lesson.briefing.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {lesson.focus.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/70"
              >
                {item}
              </span>
            ))}
          </div>
          <button className="glow-btn mt-8 rounded-full px-6 py-3 text-sm font-semibold" onClick={() => setPhase("examples")}>
            Abrir exemplos
          </button>
        </section>
      )}

      {phase === "examples" && (
        <section className="space-y-4">
          {lesson.examples.map((example) => (
            <article key={example.en} className="glass rounded-3xl p-6">
              <div className="flex items-start justify-between gap-4">
                <p className="text-2xl font-medium tracking-tight">{example.en}</p>
                <SpeakButton text={example.en} />
              </div>
              <p className="mt-3 text-white/55">{example.pt}</p>
              {example.note && <p className="mt-2 text-sm text-teal-200/70">{example.note}</p>}
            </article>
          ))}
          <button
            className="glow-btn rounded-full px-6 py-3 text-sm font-semibold"
            onClick={() => {
              setPhase("drill");
              const first = lesson.exercises[0];
              if (first.kind === "listen" && first.speak) speak(first.speak);
            }}
          >
            Iniciar drill
          </button>
        </section>
      )}

      {phase === "drill" && exercise && (
        <section className="glass rounded-3xl p-7">
          <div className="flex items-center justify-between">
            <p className="hud text-[11px] text-teal-200/70">Sinal {index + 1} / {lesson.exercises.length}</p>
            {exercise.kind === "listen" && exercise.speak && (
              <SpeakButton text={exercise.speak} label="Repetir áudio" />
            )}
          </div>
          <h2 className="display mt-4 text-3xl font-semibold">{exercise.prompt}</h2>
          {exercise.sentence && (
            <p className="mt-4 font-mono text-xl text-teal-100">{exercise.sentence}</p>
          )}
          {exercise.hint && <p className="mt-3 text-sm text-white/45">Dica: {exercise.hint}</p>}

          {exercise.kind !== "fill" && exercise.options && (
            <div className="mt-8 grid gap-3">
              {exercise.options.map((option) => {
                const selected = picked === option;
                const reveal = feedback !== "idle" && selected;
                return (
                  <button
                    key={option}
                    disabled={feedback !== "idle"}
                    onClick={() => {
                      setPicked(option);
                      lockAnswer(option);
                    }}
                    className={`rounded-2xl border px-4 py-4 text-left transition ${
                      reveal && feedback === "ok"
                        ? "border-emerald-300/40 bg-emerald-400/15"
                        : reveal && feedback === "err"
                          ? "border-rose-300/40 bg-rose-400/10"
                          : "border-white/10 bg-white/5 hover:border-teal-300/30 hover:bg-white/8"
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          )}

          {exercise.kind === "fill" && (
            <form
              className="mt-8 flex flex-col gap-4 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                if (feedback === "idle") lockAnswer(input);
              }}
            >
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                disabled={feedback !== "idle"}
                placeholder="Digite a resposta"
                className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-4 outline-none"
              />
              <button className="glow-btn rounded-2xl px-6 py-4 text-sm font-semibold" type="submit">
                Confirmar
              </button>
            </form>
          )}

          {feedback !== "idle" && (
            <div className="mt-6 flex items-center justify-between gap-4">
              <p className={feedback === "ok" ? "text-emerald-300" : "text-rose-300"}>
                {feedback === "ok" ? "Sinal confirmado." : `Correção: ${exercise.answer}`}
              </p>
              <button className="rounded-full border border-white/15 px-5 py-2 text-sm" onClick={advance}>
                Continuar
              </button>
            </div>
          )}
        </section>
      )}

      {phase === "done" && (
        <section className="glass rounded-3xl p-8 text-center">
          <p className="hud text-[11px] text-teal-200/70">Protocolo sincronizado</p>
          <h2 className="display mt-3 text-4xl font-semibold">Lição concluída</h2>
          <p className="mt-3 text-white/60">
            {score.correct}/{score.total} sinais corretos · +{lesson.xp} XP
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/learn" className="rounded-full border border-white/15 px-6 py-3 text-sm">
              Voltar à trilha
            </Link>
            {next && (
              <Link href={`/learn/${next.id}`} className="glow-btn rounded-full px-6 py-3 text-sm font-semibold">
                Próxima: {next.title}
              </Link>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
