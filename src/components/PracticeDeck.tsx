"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { allLessons } from "@/data/curriculum";
import type { Exercise } from "@/lib/types";
import { speak } from "@/lib/speech";
import { SpeakButton } from "./SpeakButton";

function shuffle<T>(items: T[]) {
  return [...items].sort(() => Math.random() - 0.5);
}

function normalize(value: string) {
  return value.trim().toLowerCase().replace(/[’']/g, "'");
}

export function PracticeDeck() {
  const deck = useMemo(() => {
    const pool: Array<Exercise & { lesson: string }> = [];
    for (const lesson of allLessons) {
      for (const exercise of lesson.exercises) {
        pool.push({ ...exercise, lesson: lesson.title });
      }
    }
    return shuffle(pool).slice(0, 8);
  }, []);

  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"idle" | "ok" | "err">("idle");
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = deck[index];

  function lock(value: string) {
    const ok = normalize(value) === normalize(current.answer);
    setFeedback(ok ? "ok" : "err");
    if (ok) setScore((s) => s + 1);
  }

  function next() {
    if (index + 1 >= deck.length) {
      setDone(true);
      return;
    }
    const upcoming = deck[index + 1];
    setIndex((i) => i + 1);
    setPicked(null);
    setInput("");
    setFeedback("idle");
    if (upcoming.kind === "listen" && upcoming.speak) speak(upcoming.speak);
  }

  if (done) {
    return (
      <div className="mx-auto w-full max-w-2xl px-5 pb-20">
        <section className="glass rounded-[2rem] p-8 text-center">
          <p className="hud text-[11px] text-teal-200/70">Sessão de treino</p>
          <h1 className="display mt-3 text-4xl">Ciclo encerrado</h1>
          <p className="mt-3 text-white/55">
            {score}/{deck.length} sinais corretos neste pulso de 8.
          </p>
          <div className="mt-8 flex justify-center gap-3">
            <button className="glow-btn rounded-full px-6 py-3 text-sm font-semibold" onClick={() => window.location.reload()}>
              Novo ciclo
            </button>
            <Link href="/learn" className="rounded-full border border-white/15 px-6 py-3 text-sm">
              Voltar à trilha
            </Link>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-5 pb-20">
      <p className="hud text-[11px] text-teal-200/70">Treino rápido · 8 sinais aleatórios</p>
      <h1 className="display mt-2 text-4xl font-semibold">Pulso de prática</h1>
      <p className="mt-3 text-white/50">Reforço sem ordem. Ideal depois de duas ou três lições.</p>

      <section className="glass mt-8 rounded-[2rem] p-7">
        <div className="flex items-center justify-between">
          <p className="hud text-[11px] text-white/40">
            {index + 1} / {deck.length} · {current.lesson}
          </p>
          {current.kind === "listen" && current.speak && (
            <SpeakButton
              text={current.speak}
              label="Áudio"
            />
          )}
        </div>
        <h2 className="display mt-4 text-3xl">{current.prompt}</h2>
        {current.sentence && <p className="mt-4 font-mono text-xl text-teal-100">{current.sentence}</p>}

        {current.kind !== "fill" && current.options && (
          <div className="mt-7 grid gap-3">
            {current.options.map((option) => (
              <button
                key={option}
                disabled={feedback !== "idle"}
                onClick={() => {
                  setPicked(option);
                  lock(option);
                }}
                className={`rounded-2xl border px-4 py-4 text-left ${
                  picked === option && feedback === "ok"
                    ? "border-emerald-300/40 bg-emerald-400/15"
                    : picked === option && feedback === "err"
                      ? "border-rose-300/40 bg-rose-400/10"
                      : "border-white/10 bg-white/5"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {current.kind === "fill" && (
          <form
            className="mt-7 flex gap-3"
            onSubmit={(event) => {
              event.preventDefault();
              if (feedback === "idle") lock(input);
            }}
          >
            <input
              value={input}
              onChange={(event) => setInput(event.target.value)}
              className="flex-1 rounded-2xl border border-white/10 bg-black/30 px-4 py-4"
              placeholder="Resposta"
            />
            <button className="glow-btn rounded-2xl px-5 text-sm font-semibold" type="submit">
              Ok
            </button>
          </form>
        )}

        {feedback !== "idle" && (
          <div className="mt-6 flex items-center justify-between">
            <p className={feedback === "ok" ? "text-emerald-300" : "text-rose-300"}>
              {feedback === "ok" ? "Confirmado." : `Gabarito: ${current.answer}`}
            </p>
            <button className="rounded-full border border-white/15 px-5 py-2 text-sm" onClick={next}>
              Continuar
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
