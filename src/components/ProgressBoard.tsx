"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { curriculum, totals } from "@/data/curriculum";
import { accuracyOf, loadProgress } from "@/lib/progress";
import type { ProgressState } from "@/lib/types";

export function ProgressBoard() {
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const state = progress ?? {
    completed: [],
    xp: 0,
    streak: 0,
    lastActive: null,
    lastLesson: null,
    accuracy: {},
  };

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-20">
      <p className="hud text-[11px] text-teal-200/70">Telemetria local</p>
      <h1 className="display mt-2 text-4xl font-semibold sm:text-5xl">Progresso</h1>
      <p className="mt-3 max-w-xl text-white/50">
        Os dados ficam neste dispositivo. Sem login nesta versão — só o protocolo e a memória da sessão.
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          ["XP", state.xp],
          ["Lições", `${state.completed.length}/${totals.lessons}`],
          ["Streak", `${state.streak}d`],
          ["Meta XP", totals.xp],
        ].map(([label, value]) => (
          <article key={String(label)} className="glass rounded-3xl p-5">
            <p className="hud text-[10px] text-white/40">{label}</p>
            <p className="mt-2 text-3xl">{value}</p>
          </article>
        ))}
      </div>

      <div className="mt-8 space-y-4">
        {curriculum.map((module) => (
          <section key={module.id} className="glass rounded-[2rem] p-6">
            <h2 className="display text-2xl">{module.title}</h2>
            <ul className="mt-4 divide-y divide-white/8">
              {module.lessons.map((lesson) => {
                const done = state.completed.includes(lesson.id);
                const acc = accuracyOf(state, lesson.id);
                return (
                  <li key={lesson.id} className="flex items-center justify-between gap-4 py-3">
                    <div>
                      <p>{lesson.title}</p>
                      <p className="text-sm text-white/40">
                        {done ? "Sincronizado" : "Pendente"}
                        {acc !== null ? ` · precisão ${acc}%` : ""}
                      </p>
                    </div>
                    <Link href={`/learn/${lesson.id}`} className="text-sm text-teal-200">
                      Abrir
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
