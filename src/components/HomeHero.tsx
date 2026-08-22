"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { curriculum, totals } from "@/data/curriculum";
import { loadProgress } from "@/lib/progress";

export function HomeHero() {
  const [xp, setXp] = useState(0);
  const [done, setDone] = useState(0);

  useEffect(() => {
    const progress = loadProgress();
    setXp(progress.xp);
    setDone(progress.completed.length);
  }, []);

  const pct = Math.round((done / totals.lessons) * 100);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pb-20 pt-6">
      <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="hud text-[11px] text-teal-200/80">Protocolo 01 · Inglês · v1.0</p>
          <h1 className="display mt-4 max-w-xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            Inglês em sequência.
            <span className="block bg-gradient-to-r from-teal-200 via-white to-indigo-200 bg-clip-text text-transparent">
              Fluência em protocolo.
            </span>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-white/60">
            Liguage é um laboratório de aprendizado passo a passo. Nesta versão, só inglês —
            do som à conversa, sem ruído e sem atalho aleatório.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/learn" className="glow-btn rounded-full px-7 py-3.5 text-sm font-semibold">
              Iniciar protocolo
            </Link>
            <Link href="/practice" className="rounded-full border border-white/15 px-7 py-3.5 text-sm text-white/80">
              Treino rápido
            </Link>
          </div>
        </div>

        <aside className="glass relative overflow-hidden rounded-[2rem] p-6">
          <div className="absolute right-6 top-6 h-16 w-16 rounded-full border border-teal-300/20">
            <div className="absolute inset-0 rounded-full border border-teal-300/40 animate-[pulse-ring_2.8s_ease-out_infinite]" />
          </div>
          <p className="hud text-[11px] text-white/40">Status da sessão</p>
          <p className="display mt-4 text-4xl">{pct}%</p>
          <p className="mt-1 text-white/50">do protocolo inglês concluído</p>
          <dl className="mt-8 grid grid-cols-3 gap-3">
            {[
              ["Módulos", totals.modules],
              ["Lições", totals.lessons],
              ["XP", xp || totals.xp],
            ].map(([label, value]) => (
              <div key={String(label)} className="rounded-2xl border border-white/8 bg-black/20 p-3">
                <dt className="hud text-[10px] text-white/35">{label}</dt>
                <dd className="mt-1 text-xl">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-white/45">
            {done} de {totals.lessons} lições sincronizadas neste dispositivo.
          </p>
        </aside>
      </section>

      <section className="mt-20 grid gap-4 md:grid-cols-3">
        {[
          ["01 · Som", "Alfabeto, vogais, TH e ritmo — o hardware da fala."],
          ["02 · Estrutura", "SVO, to be, artigos e perguntas. A frase como sistema."],
          ["03 · Missão", "Café, rua, loja e fluência integrada. Inglês operacional."],
        ].map(([title, copy]) => (
          <article key={title} className="glass rounded-3xl p-6">
            <p className="hud text-[11px] text-teal-200/70">{title}</p>
            <p className="mt-3 text-white/70">{copy}</p>
          </article>
        ))}
      </section>

      <section className="mt-8 glass rounded-3xl p-6">
        <p className="hud text-[11px] text-white/40">Mapa do protocolo</p>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {curriculum.map((module) => (
            <Link
              key={module.id}
              href="/learn"
              className="rounded-2xl border border-white/8 bg-white/4 p-4 transition hover:border-teal-300/25"
            >
              <p className="hud text-[10px] text-indigo-200/70">Módulo {module.code}</p>
              <p className="mt-2 text-lg font-medium">{module.title}</p>
              <p className="mt-1 text-sm text-white/45">{module.lessons.length} lições · {module.phase}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
