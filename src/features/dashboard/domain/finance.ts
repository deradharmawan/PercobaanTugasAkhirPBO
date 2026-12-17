import { POINTS_PER_CANCEL, DUE_SOON_DAYS, LOW_LIMIT_RATIO, type EmotionLabel } from "@/core/constants/rules";
import type { AppData, Expense, HealthStatus, PayLaterBill } from "@/core/constants/types";
import { daysUntil } from "@/core/utils/format";

/** Tagihan belum lunas. */
export function unpaidBills(bills: PayLaterBill[]): PayLaterBill[] {
  return bills.filter((b) => !b.paid);
}

/** Sisa limit = total limit − tagihan PayLater belum lunas. */
export function remainingLimit(data: AppData): number {
  const unpaid = unpaidBills(data.bills).reduce((s, b) => s + b.amount, 0);
  return Math.max(0, (data.profile?.paylaterLimit ?? 0) - unpaid);
}

/** Saldo aman = saldo − dana disisihkan − tagihan belum lunas yang jatuh tempo dalam 30 hari. */
export function safeBalance(data: AppData): number {
  if (!data.profile) return 0;
  const dueSoon = unpaidBills(data.bills)
    .filter((b) => daysUntil(b.dueDate) <= DUE_SOON_DAYS)
    .reduce((s, b) => s + b.amount, 0);
  return data.profile.balance - data.profile.reserved - dueSoon;
}

/** Status kesehatan keuangan: Aman, Waspada, Bahaya. */
export function healthStatus(data: AppData): HealthStatus {
  const overdue = unpaidBills(data.bills).some((b) => daysUntil(b.dueDate) < 0);
  if (overdue || safeBalance(data) <= 0) return "bahaya";

  const limit = data.profile?.paylaterLimit ?? 0;
  const sisa = remainingLimit(data);
  const lowLimit = limit > 0 && sisa / limit < LOW_LIMIT_RATIO;
  const thinBalance = safeBalance(data) < (data.profile?.monthlyIncome ?? 0) * 0.2;
  if (lowLimit || thinBalance) return "waspada";
  return "aman";
}

/** Tambah poin untuk pembelian yang dibatalkan setelah timer selesai (sekali per barang). */
export function pointsForCancel(): number {
  return POINTS_PER_CANCEL;
}

/** Rekap per platform untuk PayLater Hub. */
export function platformRecap(bills: PayLaterBill[]) {
  const map = new Map<string, { total: number; unpaid: number; count: number }>();
  for (const b of bills) {
    const e = map.get(b.platform) ?? { total: 0, unpaid: 0, count: 0 };
    e.total += b.amount;
    if (!b.paid) e.unpaid += b.amount;
    e.count += 1;
    map.set(b.platform, e);
  }
  return [...map.entries()].map(([platform, v]) => ({ platform, ...v }));
}

/** Tagihan belum lunas terdekat (diurutkan jatuh tempo), maksimal `limit`. */
export function upcomingBills(bills: PayLaterBill[], limit = 3): PayLaterBill[] {
  return unpaidBills(bills)
    .slice()
    .sort((a, b) => daysUntil(a.dueDate) - daysUntil(b.dueDate))
    .slice(0, limit);
}

export interface EmotionBucket {
  emotion: EmotionLabel;
  total: number;
}

/** Kelompokkan pengeluaran bulan berjalan (atau semua) berdasarkan label emosi. */
export function emotionTotals(expenses: Expense[], onlyCurrentMonth = true): EmotionBucket[] {
  const now = new Date();
  const key = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const filtered = onlyCurrentMonth
    ? expenses.filter((e) => e.date.startsWith(key))
    : expenses;

  const map = new Map<EmotionLabel, number>();
  for (const e of filtered) {
    map.set(e.emotion, (map.get(e.emotion) ?? 0) + e.price);
  }
  return [...map.entries()].map(([emotion, total]) => ({ emotion, total }));
}

/** Total pengeluaran bulan berjalan. */
export function monthSpending(expenses: Expense[]): number {
  return emotionTotals(expenses, true).reduce((s, b) => s + b.total, 0);
}
