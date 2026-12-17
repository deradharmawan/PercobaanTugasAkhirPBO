import type { EmotionLabel } from "@/core/constants/rules";
import { EMOTION_LABELS } from "@/core/constants/rules";
import type { EmotionBucket } from "@/features/dashboard/domain/finance";
import { formatRupiah } from "@/core/utils/format";

const EMOJI: Record<EmotionLabel, string> = {
  senang: "😄",
  bosan: "😐",
  stres: "😣",
  fomo: "🫨",
  "biasa saja": "😌",
};

const BAR_COLOR: Record<EmotionLabel, string> = {
  senang: "var(--color-teal-500)",
  bosan: "var(--color-ink-300)",
  stres: "var(--color-grape-500)",
  fomo: "var(--color-coral-500)",
  "biasa saja": "var(--color-honey-500)",
};

/** Grafik emosi pengeluaran bulanan — batang horizontal dengan ikon + angka. */
export function EmotionChart({ buckets }: { buckets: EmotionBucket[] }) {
  const totals = new Map(buckets.map((b) => [b.emotion, b.total]));
  const max = Math.max(1, ...buckets.map((b) => b.total));

  if (buckets.length === 0) {
    return (
      <p className="rounded-xl bg-cream-100 px-4 py-6 text-center text-sm text-ink-500">
        Belum ada pengeluaran tercatat bulan ini. Tenang, itu juga prestasi 😉
      </p>
    );
  }

  return (
    <ul className="space-y-3">
      {EMOTION_LABELS.map((emotion) => {
        const value = totals.get(emotion) ?? 0;
        const pct = value > 0 ? (value / max) * 100 : 0;
        return (
          <li key={emotion} className="flex items-center gap-3">
            <span className="w-9 text-center text-lg leading-none" aria-hidden="true">
              {EMOJI[emotion]}
            </span>
            <span className="w-16 shrink-0 text-xs font-bold text-ink-700 capitalize">
              {emotion}
            </span>
            <div className="h-4 flex-1 overflow-hidden rounded-full bg-cream-100">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${value > 0 ? Math.max(6, pct) : 0}%`,
                  backgroundColor: BAR_COLOR[emotion],
                }}
                aria-hidden="true"
              />
            </div>
            <span className="tnum w-24 shrink-0 text-right text-xs font-bold text-ink-700">
              {value > 0 ? formatRupiah(value) : "—"}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
