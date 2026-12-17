import type { PayLaterBill } from "@/core/constants/types";
import { daysUntil, formatRupiah } from "@/core/utils/format";

/** Kategori pengingat tagihan: H-7, H-3, H-1, lewat tempo, atau "aman". */
export type ReminderLevel = "overdue" | "h1" | "h3" | "h7" | "none";

export function reminderLevel(dueDate: string): ReminderLevel {
  const d = daysUntil(dueDate);
  if (d < 0) return "overdue";
  if (d === 0) return "h1";
  if (d <= 1) return "h1";
  if (d <= 3) return "h3";
  if (d <= 7) return "h7";
  return "none";
}

export const REMINDER_TEXT: Record<ReminderLevel, string> = {
  overdue: "Sudah lewat jatuh tempo — segera lunasi agar bebas denda",
  h1: "H-1 / jatuh tempo hari ini atau besok",
  h3: "H-3 — siapkan dananya",
  h7: "H-7 — catat tanggalnya",
  none: "Masih aman",
};

export const REMINDER_TONE: Record<ReminderLevel, "danger" | "warn" | "neutral"> = {
  overdue: "danger",
  h1: "danger",
  h3: "warn",
  h7: "neutral",
  none: "neutral",
};

/** Daftar tagihan yang butuh perhatian (overdue / H-1 / H-3 / H-7). */
export function billsNeedingAttention(bills: PayLaterBill[]): PayLaterBill[] {
  return bills
    .filter((b) => !b.paid && reminderLevel(b.dueDate) !== "none")
    .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate));
}

export interface CalendarCell {
  day: number;
  iso: string;
  inMonth: boolean;
}

/** Bangun grid kalender untuk bulan tertentu (0 = Januari). */
export function buildCalendar(year: number, month: number): CalendarCell[] {
  const first = new Date(year, month, 1);
  const startWeekday = first.getDay(); // 0 = Minggu
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const pad = (n: number) => String(n).padStart(2, "0");

  const cells: CalendarCell[] = [];
  // Hari dari bulan sebelumnya untuk mengisi baris pertama.
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = startWeekday - 1; i >= 0; i--) {
    const d = new Date(year, month - 1, prevDays - i);
    cells.push({
      day: d.getDate(),
      iso: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      inMonth: false,
    });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, iso: `${year}-${pad(month + 1)}-${pad(d)}`, inMonth: true });
  }
  // Lengkapi hingga 7 kolom × 6 baris.
  const total = Math.ceil(cells.length / 7) * 7;
  let next = 1;
  while (cells.length < total) {
    const d = new Date(year, month + 1, next++);
    cells.push({
      day: d.getDate(),
      iso: `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`,
      inMonth: false,
    });
  }
  return cells;
}

/** Nama bulan Indonesia. */
export const MONTH_NAMES = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export const DAY_HEADERS = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];

/** Ringkas nominal untuk tampilan kalender: "480rb", "1,2jt". */
export function shortAmount(amount: number): string {
  if (amount >= 1_000_000) {
    const jt = amount / 1_000_000;
    return `${jt.toLocaleString("id-ID", { maximumFractionDigits: 1 })}jt`;
  }
  if (amount >= 1000) {
    return `${Math.round(amount / 1000)}rb`;
  }
  return formatRupiah(amount);
}
