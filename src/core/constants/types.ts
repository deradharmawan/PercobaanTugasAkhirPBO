import type { EmotionLabel, PaymentMethod } from "@/core/constants/rules";
import type { HealthStatus } from "@/core/constants/rules";

export type { HealthStatus };

/** Profil pengguna hasil onboarding. */
export interface Profile {
  name: string;
  /** Penghasilan per jam (rupiah). Bila pengguna input bulanan, dihitung dari bulanan ÷ jam kerja. */
  hourlyIncome: number;
  /** Simpanan mode input: "jam" atau "bulanan" untuk tampilan pengaturan. */
  incomeMode: "jam" | "bulanan";
  monthlyIncome: number;
  workHoursPerMonth: number;
  balance: number;
  /** Dana wajib disisihkan (tabungan/kebutuhan tetap). */
  reserved: number;
  /** Total limit PayLater gabungan. */
  paylaterLimit: number;
}

export interface PayLaterBill {
  id: string;
  platform: string;
  amount: number;
  /** Tanggal jatuh tempo "YYYY-MM-DD". */
  dueDate: string;
  paid: boolean;
}

export interface CoolingItem {
  id: string;
  name: string;
  url: string;
  price: number;
  method: PaymentMethod;
  createdAt: number;
  /** Hasil setelah jeda selesai (belum diisi saat masih menunggu). */
  outcome?: "cancelled" | "bought" | "wishlist";
}

export interface WishlistItem {
  id: string;
  name: string;
  url: string;
  price: number;
  addedAt: number;
}

export interface Expense {
  id: string;
  name: string;
  price: number;
  method: PaymentMethod;
  emotion: EmotionLabel;
  /** Tanggal "YYYY-MM-DD". */
  date: string;
  /**true jika dibeli setelah timer selesai (bukan impulsif mentah). */
  afterCooldown: boolean;
}

export interface Achievement {
  id: string;
  label: string;
  emoji: string;
  /** Tanggal "YYYY-MM-DD" pencapaian. */
  date: string;
}

/** Semua data aplikasi — satu objek, satu kunci localStorage. */
export interface AppData {
  version: 1;
  onboarded: boolean;
  profile: Profile | null;
  bills: PayLaterBill[];
  /** Barang yang sedang/telah melewati cooling-off. */
  coolingHistory: CoolingItem[];
  wishlist: WishlistItem[];
  expenses: Expense[];
  points: number;
  /** Poin yang pernah ditukar voucer (tetap tercatat untuk statistik). */
  redeemed: number;
  /** Pencapaian harian saat berhasil menahan diri. */
  achievements: Achievement[];
  reduceMotion: boolean;
}
