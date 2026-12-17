import type { AppData } from "@/core/constants/types";
import { isoDaysFromToday } from "@/core/utils/format";

/** Persona contoh: Nadia, 21 tahun, mahasiswa dengan kerja paruh waktu, 2 layanan PayLater. */
export function sampleData(): AppData {
  return {
    version: 1,
    onboarded: true,
    profile: {
      name: "Nadia",
      hourlyIncome: 25000,
      incomeMode: "bulanan",
      monthlyIncome: 2_750_000,
      workHoursPerMonth: 110,
      balance: 1_850_000,
      reserved: 600_000,
      paylaterLimit: 4_000_000,
    },
    bills: [
      { id: "b1", platform: "SPayLater", amount: 480_000, dueDate: isoDaysFromToday(9), paid: false },
      { id: "b2", platform: "GoPayLater", amount: 260_000, dueDate: isoDaysFromToday(2), paid: false },
      { id: "b3", platform: "SPayLater", amount: 350_000, dueDate: isoDaysFromToday(24), paid: false },
      { id: "b4", platform: "Akulaku", amount: 150_000, dueDate: isoDaysFromToday(-12), paid: true },
    ],
    coolingHistory: [
      {
        id: "c1",
        name: "Tumbler estetik 900ml",
        url: "https://tokodemolink.com/tumbler",
        price: 89_000,
        method: "paylater",
        createdAt: Date.now() - 86_400_000 * 6,
      },
    ],
    wishlist: [
      {
        id: "w1",
        name: "Sepatu lari diskon 40%",
        url: "https://tokodemolink.com/sepatu",
        price: 620_000,
        addedAt: Date.now() - 86_400_000 * 10,
      },
    ],
    expenses: [
      { id: "e1", name: "Hoodie flash sale", price: 210_000, method: "paylater", emotion: "fomo", date: isoDaysFromToday(-14), afterCooldown: true },
      { id: "e2", name: "Skincare restock", price: 175_000, method: "saldo", emotion: "biasa saja", date: isoDaysFromToday(-8), afterCooldown: true },
      { id: "e3", name: "Bakso gebuk rasa rindu", price: 35_000, method: "saldo", emotion: "stres", date: isoDaysFromToday(-4), afterCooldown: false },
    ],
    points: 150,
    redeemed: 0,
    achievements: [
      { id: "a1", label: "Menahan diri dari hoodie", emoji: "🧘", date: isoDaysFromToday(-6) },
      { id: "a2", label: "Jeda tanpa beli 3x", emoji: "🌱", date: isoDaysFromToday(-2) },
    ],
    reduceMotion: false,
  };
}
