"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { curriculum, totals } from "@/data/curriculum";
import { loadProgress } from "@/lib/progress";
import type { ProgressState } from "@/lib/types";

export function LearnPath() {
  const [progress, setProgress] = useState<ProgressState | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
  }, []);

  const completed = progress?.completed ?? [];
  const pct = Math.round((completed.length / totals.lessons) * 100);

  const nextLesson = useMemo(() => {
    for (const module of curriculum) {
      for (const lesson of module.lessons) {
        if (!completed.includes(lesson.id)) return lesson;
      }
    }
    return null;
  }, [completed]);

  return (
    <div className="mx-auto w-full max-w-6xl px-5 pb-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="hud text-[11px] text-teal-200/70">Trilha linear · Inglês</p>
          <h1 className="display mt-2 text-4xl font-semibold sm:text-5xl">Protocolo de aprendizado</h1>
          <p className="mt-3 max-w-xl text-white/55">
            Avance em ordem. Cada lição destrava a seguinte. Sem pular o hardware do idioma.
          </p>
        </div>
        <div className="glass rounded-2xl px-5 py-4">
          <p className="hud text-[10px] text-white/40">conclusão</p>
          <p className="text-2xl">{pct}%</p>
        </div>
      </div>

      {nextLesson && (
        <Link
          href={`/learn/${nextLesson.id}`}
          className="glow-btn mb-8 inline-flex rounded-full px-6 py-3 text-sm font-semibold"
        >
          Continuar: {nextLesson.title}
        </Link>
      )}

      <div className="space-y-8">
        {curriculum.map((module, moduleIndex) => {
          const lockedModule =
            moduleIndex > 0 &&
            !curriculum[moduleIndex - 1].lessons.every((lesson) => completed.includes(lesson.id));

          return (
            <section key={module.id} className="glass rounded-[2rem] p-6">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="hud text-[11px] text-indigo-200/70">
                    Módulo {module.code} · {module.phase}
                  </p>
                  <h2 className="display mt-2 text-3xl">{module.title}</h2>
                  <p className="mt-2 text-white/50">{module.subtitle}</p>
                </div>
                {lockedModule && (
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40">
                    Bloqueado
                  </span>
                )}
              </div>
              <ol className="mt-6 grid gap-3 md:grid-cols-2">
                {module.lessons.map((lesson, lessonIndex) => {
                  const done = completed.includes(lesson.id);
                  const prevDone =
                    lessonIndex === 0
                      ? !lockedModule
                      : completed.includes(module.lessons[lessonIndex - 1].id);
                  const open = done || prevDone;
                  const inner = (
                    <>
                      <span className="hud text-[10px] text-teal-200/60">
                        {String(lesson.index).padStart(2, "0")} · {lesson.minutes} min
                      </span>
                      <span className="mt-2 block text-lg font-medium">{lesson.title}</span>
                      <span className="mt-1 block text-sm text-white/45">{lesson.subtitle}</span>
                    </>
                  );

                  if (!open) {
                    return (
                      <li
                        key={lesson.id}
                        className="rounded-2xl border border-white/8 bg-black/20 p-4 opacity-45"
                      >
                        {inner}
                      </li>
                    );
                  }

                  return (
                    <li key={lesson.id}>
                      <Link
                        href={`/learn/${lesson.id}`}
                        className={`block rounded-2xl border p-4 transition hover:border-teal-300/30 ${
                          done
                            ? "border-emerald-300/25 bg-emerald-400/8"
                            : "border-white/10 bg-white/4"
                        }`}
                      >
                        {inner}
                        {done && (
                          <span className="mt-3 block text-xs text-emerald-300">Sincronizado</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}
