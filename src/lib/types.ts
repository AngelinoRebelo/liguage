export type ExerciseKind = "choice" | "fill" | "listen";

export type Exercise = {
  id: string;
  kind: ExerciseKind;
  prompt: string;
  speak?: string;
  sentence?: string;
  options?: string[];
  answer: string;
  hint?: string;
};

export type Example = {
  en: string;
  pt: string;
  note?: string;
};

export type Lesson = {
  id: string;
  moduleId: string;
  index: number;
  title: string;
  subtitle: string;
  minutes: number;
  xp: number;
  briefing: string[];
  focus: string[];
  examples: Example[];
  exercises: Exercise[];
};

export type Module = {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  phase: string;
  lessons: Lesson[];
};

export type ProgressState = {
  completed: string[];
  xp: number;
  streak: number;
  lastActive: string | null;
  lastLesson: string | null;
  accuracy: Record<string, { correct: number; total: number }>;
};
