/** Format angka jadi Rupiah, mis. 1250000 -> "Rp1.250.000". */
export function formatRupiah(value: number): string {
  const rounded = Math.round(value);
  const sign = rounded < 0 ? "-" : "";
  return `${sign}Rp${Math.abs(rounded).toLocaleString("id-ID")}`;
}

/** Konversi harga ke jam kerja: harga / penghasilan per jam. */
export function priceToWorkHours(price: number, hourlyIncome: number): number {
  if (hourlyIncome <= 0) return 0;
  return price / hourlyIncome;
}

/** Tampilkan jam kerja dengan 1 desimal bila perlu, mis. 12 -> "12", 12.5 -> "12,5". */
export function formatHours(hours: number): string {
  const rounded = Math.round(hours * 10) / 10;
  return rounded.toLocaleString("id-ID", { maximumFractionDigits: 1 });
}

/** Tanggal hari ini dalam format "YYYY-MM-DD" (lokal, bukan UTC). */
export function todayISO(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Selisih hari dari hari ini ke tanggal "YYYY-MM-DD" (positif = belum jatuh tempo). */
export function daysUntil(isoDate: string): number {
  const [y, m, d] = isoDate.split("-").map(Number);
  const target = new Date(y, m - 1, d);
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((target.getTime() - startToday.getTime()) / 86_400_000);
}

/** Tanggal "YYYY-MM-DD" n hari dari sekarang. */
export function isoDaysFromToday(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Penyimpanan localStorage yang aman dipakai di mana saja. */
export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* penyimpanan penuh atau diblokir — abaikan */
  }
}
