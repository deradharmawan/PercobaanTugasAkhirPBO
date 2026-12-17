import type { PaymentMethod } from "@/core/constants/rules";
import { loadJSON, saveJSON } from "@/core/utils/format";

/** Sesi cooling-off aktif. Disimpan terpisah (ephemeral), berdasarkan waktu selesai. */
export interface CooldownSession {
  id: string;
  name: string;
  url: string;
  /** Foto produk sebagai data URL (opsional, hanya untuk pratinjau sesi). */
  imageDataUrl?: string;
  price: number;
  method: PaymentMethod;
  /** Epoch ms saat jeda dimulai. */
  startedAt: number;
  /** Epoch ms saat jeda selesai. */
  endsAt: number;
}

const KEY = "pausepay-cooldown-v1";

export function loadSession(): CooldownSession | null {
  return loadJSON<CooldownSession | null>(KEY, null);
}

export function saveSession(session: CooldownSession | null): void {
  if (session === null) {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* abaikan */
    }
    return;
  }
  saveJSON(KEY, session);
}
