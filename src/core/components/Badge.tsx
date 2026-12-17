import type { ReactNode } from "react";

type Tone = "neutral" | "safe" | "warn" | "danger" | "teal" | "coral" | "grape" | "honey";

const TONES: Record<Tone, string> = {
  neutral: "bg-cream-100 text-ink-700 border-cream-200",
  safe: "bg-teal-50 text-teal-700 border-teal-100",
  warn: "bg-[#fff3dd] text-honey-700 border-honey-100",
  danger: "bg-coral-50 text-coral-700 border-coral-100",
  teal: "bg-teal-50 text-teal-700 border-teal-100",
  coral: "bg-coral-50 text-coral-700 border-coral-100",
  grape: "bg-grape-50 text-grape-700 border-grape-100",
  honey: "bg-honey-50 text-honey-700 border-honey-100",
};

/** Lencana status: selalu berisi ikon/teks, bukan hanya warna. */
export function Badge({
  children,
  tone = "neutral",
  className = "",
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold whitespace-nowrap ${TONES[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
