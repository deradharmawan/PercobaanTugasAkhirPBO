/**
 * Aturan hitung PausePay — semua asumsi angka ada di file ini
 * agar mudah diubah tanpa menyentuh UI.
 */

/** Durasi timer cooling-off dalam detik (mode normal). */
export const COOLDOWN_SECONDS = 15 * 60;

/** Durasi timer saat mode demo (?demo=1) untuk presentasi. */
export const COOLDOWN_SECONDS_DEMO = 15;

/** Poin hemat per pembelian yang dibatalkan setelah timer selesai (sekali per barang). */
export const POINTS_PER_CANCEL = 50;

/** Tagihan dianggap "segera jatuh tempo" bila dalam rentang hari ini. */
export const DUE_SOON_DAYS = 30;

/** Batas "sisa limit menipis": di bawah 30% dari total limit. */
export const LOW_LIMIT_RATIO = 0.3;

export type HealthStatus = "aman" | "waspada" | "bahaya";

export const STATUS_LABEL: Record<HealthStatus, string> = {
  aman: "Aman",
  waspada: "Waspada",
  bahaya: "Bahaya",
};

/** Pengingat tagihan: hari sebelum jatuh tempo. */
export const REMINDER_DAYS = [7, 3, 1] as const;

export const EMOTION_LABELS = [
  "senang",
  "bosan",
  "stres",
  "fomo",
  "biasa saja",
] as const;

export type EmotionLabel = (typeof EMOTION_LABELS)[number];

export const PAYMENT_METHODS = ["saldo", "paylater"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

/** Pesan maskot selama timer berjalan (bergilir tiap beberapa detik). */
export const MASCOT_CALM_LINES = [
  "Tarik napas dulu, ya. Kamu nggak harus buru-buru.",
  "Promo bakal ada lagi, tapi dompetmu cuma satu.",
  "Coba bayangin barang ini 3 bulan lagi. Masih kepakai?",
  "Jeda ini bukan larangan — cuma ruang buat mikir.",
  "Kamu udah kuat nahan diri sebelumnya. Kali ini juga bisa.",
] as const;
