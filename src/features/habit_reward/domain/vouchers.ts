/** Voucer investasi mini — simulasi konsep, bukan produk keuangan nyata. */
export interface Voucher {
  id: string;
  name: string;
  emoji: string;
  cost: number;
  desc: string;
}

/** Katalog voucer (nilai nominal sengaja kecil, sekadar simulasi). */
export const VOUCHERS: Voucher[] = [
  {
    id: "v-rdn",
    name: "Reksa dana uang Rp5.000",
    emoji: "🪙",
    cost: 100,
    desc: "Simulasi: alihkan Rp5.000 ke reksa dana pasar uang.",
  },
  {
    id: "v-sbn",
    name: "SBN ritel Rp25.000",
    emoji: "🏦",
    cost: 300,
    desc: "Simulasi: sisihkan Rp25.000 untuk SBN ritel.",
  },
  {
    id: "v-saham",
    name: "Saham starter Rp10.000",
    emoji: "📈",
    cost: 250,
    desc: "Simulasi: belajar investasi saham dari Rp10.000.",
  },
];

export const REDEEMED_VOUCHER_LABEL = "Voucer hanya simulasi — tidak membuka akun atau transaksi nyata.";

export function canRedeem(points: number, cost: number): boolean {
  return points >= cost;
}
