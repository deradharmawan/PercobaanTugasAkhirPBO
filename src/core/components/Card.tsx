import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  tone?: "default" | "teal" | "coral" | "grape" | "honey";
  padded?: boolean;
}

const TONES = {
  default: "bg-white border-cream-200",
  teal: "bg-teal-50 border-teal-100",
  coral: "bg-coral-50 border-coral-100",
  grape: "bg-grape-50 border-grape-100",
  honey: "bg-honey-50 border-honey-100",
} as const;

export function Card({
  children,
  tone = "default",
  padded = true,
  className = "",
  ...rest
}: CardProps) {
  return (
    <div
      className={`rounded-card border shadow-soft ${TONES[tone]} ${padded ? "p-5 sm:p-6" : ""} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export function SectionTitle({
  eyebrow,
  title,
  desc,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {eyebrow && (
        <p className="mb-1 text-xs font-bold tracking-[0.14em] text-ink-500 uppercase">
          {eyebrow}
        </p>
      )}
      <h2 className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">{title}</h2>
      {desc && <p className="mt-1.5 max-w-2xl text-sm text-ink-500 sm:text-[0.95rem]">{desc}</p>}
    </div>
  );
}
