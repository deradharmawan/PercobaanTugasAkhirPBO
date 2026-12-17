interface TimerRingProps {
  /** Progress 0..1 (sudah berjalan). */
  progress: number;
  label: string;
  size?: number;
  stroke?: number;
  color?: string;
  trackColor?: string;
  /** Label teks bantu untuk pembaca layar. */
  ariaLabel: string;
}

/** Cincin timer yang menenangkan — progress bergerak pelan seiring waktu. */
export function TimerRing({
  progress,
  label,
  size = 180,
  stroke = 12,
  color = "var(--color-coral-500)",
  trackColor = "var(--color-cream-200)",
  ariaLabel,
}: TimerRingProps) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.min(1, Math.max(0, progress));
  const dash = c * clamped;

  return (
    <div
      className="relative inline-flex items-center justify-center"
      role="timer"
      aria-label={ariaLabel}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={trackColor}
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${c}`}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{ transition: "stroke-dasharray 1s linear" }}
        />
      </svg>
      <span className="tnum absolute text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
        {label}
      </span>
    </div>
  );
}
