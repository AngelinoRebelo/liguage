"use client";

import { speak } from "@/lib/speech";

export function SpeakButton({
  text,
  label = "Ouvir",
}: {
  text: string;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => speak(text)}
      className="inline-flex items-center gap-2 rounded-full border border-teal-300/25 bg-teal-300/10 px-3 py-1.5 text-xs text-teal-100 transition hover:bg-teal-300/20"
    >
      <span className="grid h-4 w-4 place-items-center">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
          <path d="M3 10v4h4l5 4V6L7 10H3zm13.5 2a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z" />
        </svg>
      </span>
      {label}
    </button>
  );
}
