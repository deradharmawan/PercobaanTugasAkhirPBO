import {
  COOLDOWN_SECONDS,
  COOLDOWN_SECONDS_DEMO,
  MASCOT_CALM_LINES,
  type PaymentMethod,
} from "@/core/constants/rules";
import type { AppData } from "@/core/constants/types";
import { formatHours, priceToWorkHours } from "@/core/utils/format";
import { remainingLimit, safeBalance } from "@/features/dashboard/domain/finance";

/** Durasi jeda sesuai mode (normal 15 menit, demo 15 detik). */
export function cooldownSeconds(demo: boolean): number {
  return demo ? COOLDOWN_SECONDS_DEMO : COOLDOWN_SECONDS;
}

/** Sisa detik dari `endsAt` (tidak pernah negatif). */
export function secondsLeft(endsAt: number, now: number): number {
  return Math.max(0, Math.ceil((endsAt - now) / 1000));
}

/** Format "MM:SS" dari total detik. */
export function formatCountdown(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/** Label konversi jam kerja, mis. "12,5". */
export function workHoursLabel(price: number, hourlyIncome: number): string {
  return formatHours(priceToWorkHours(price, hourlyIncome));
}

/** Pesan maskot bergilir tiap 4 detik selama jeda. */
export function mascotLineFor(elapsedSeconds: number): string {
  const idx = Math.floor(elapsedSeconds / 4) % MASCOT_CALM_LINES.length;
  return MASCOT_CALM_LINES[idx];
}

export interface Impact {
  safeBefore: number;
  safeAfter: number;
  limitBefore: number;
  limitAfter: number;
  /** Saldo atau limit yang terdampak pembelian. */
  affects: PaymentMethod;
}

/** Gambaran dampak: saldo aman & sisa limit sebelum/sesudah membeli. */
export function computeImpact(data: AppData, price: number, method: PaymentMethod): Impact {
  const safeBefore = safeBalance(data);
  const limitBefore = remainingLimit(data);
  return {
    safeBefore,
    safeAfter: method === "saldo" ? safeBefore - price : safeBefore,
    limitBefore,
    limitAfter: method === "paylater" ? limitBefore - price : limitBefore,
    affects: method,
  };
}
