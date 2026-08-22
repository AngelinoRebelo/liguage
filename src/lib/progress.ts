import type { ProgressState } from "./types";

const KEY = "liguage.progress.v1";

const empty: ProgressState = {
  completed: [],
  xp: 0,
  streak: 0,
  lastActive: null,
  lastLesson: null,
  accuracy: {},
};

function today() {
  return new Date().toISOString().slice(0, 10);
}

function yesterday() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  return date.toISOString().slice(0, 10);
}

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") return empty;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) } as ProgressState;
  } catch {
    return empty;
  }
}

export function saveProgress(state: ProgressState) {
  localStorage.setItem(KEY, JSON.stringify(state));
}

export function recordAnswer(
  state: ProgressState,
  lessonId: string,
  correct: boolean,
): ProgressState {
  const current = state.accuracy[lessonId] ?? { correct: 0, total: 0 };
  return {
    ...state,
    accuracy: {
      ...state.accuracy,
      [lessonId]: {
        correct: current.correct + (correct ? 1 : 0),
        total: current.total + 1,
      },
    },
  };
}

export function completeLesson(
  state: ProgressState,
  lessonId: string,
  xp: number,
): ProgressState {
  if (state.completed.includes(lessonId)) {
    return { ...state, lastLesson: lessonId, lastActive: today() };
  }

  const last = state.lastActive;
  let streak = state.streak;
  if (last === today()) {
    streak = Math.max(1, streak);
  } else if (last === yesterday()) {
    streak += 1;
  } else {
    streak = 1;
  }

  return {
    ...state,
    completed: [...state.completed, lessonId],
    xp: state.xp + xp,
    streak,
    lastActive: today(),
    lastLesson: lessonId,
  };
}

export function accuracyOf(state: ProgressState, lessonId: string) {
  const entry = state.accuracy[lessonId];
  if (!entry || entry.total === 0) return null;
  return Math.round((entry.correct / entry.total) * 100);
}
