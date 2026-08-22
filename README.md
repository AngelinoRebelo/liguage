# Liguage

Plataforma de aprendizado de idiomas com visual futurista. A primeira versão é 100% focada em **inglês passo a passo**: som, vocabulário, estrutura da frase, conversação e missões de fluência.

## Como funciona

1. Abra a **Trilha** e avance as lições em ordem.
2. Cada lição tem briefing, exemplos com áudio e um drill curto.
3. Use **Treino** para um pulso aleatório de 8 sinais.
4. O progresso fica salvo neste dispositivo (localStorage).

## Stack

- Next.js 16 (App Router)
- TypeScript + Tailwind CSS 4
- Pronúncia via Web Speech API
- Deploy com Docker no Railway

## Local

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Produção

```bash
npm run build
npm start
```
