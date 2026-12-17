import { useMemo, useState } from "react";
import { useStore } from "@/app/store";
import { Badge } from "@/core/components/Badge";
import { Button } from "@/core/components/Button";
import { Card, SectionTitle } from "@/core/components/Card";
import { Mascot } from "@/core/components/Mascot";
import { IconCheck, IconSparkle } from "@/core/components/icons";
import { todayISO } from "@/core/utils/format";
import {
  canRedeem,
  REDEEMED_VOUCHER_LABEL,
  VOUCHERS,
  type Voucher,
} from "@/features/habit_reward/domain/vouchers";

export default function RewardsPage() {
  const { data, update } = useStore();
  const [justRedeemed, setJustRedeemed] = useState<Voucher | null>(null);

  const today = todayISO();
  const achievedToday = data.achievements.some((a) => a.date === today);

  const cancelledTotal = useMemo(
    () => data.coolingHistory.filter((c) => c.outcome === "cancelled").length,
    [data.coolingHistory],
  );
  const savedTotal = useMemo(
    () =>
      data.coolingHistory
        .filter((c) => c.outcome === "cancelled")
        .reduce((s, c) => s + c.price, 0),
    [data.coolingHistory],
  );

  function redeem(v: Voucher) {
    if (!canRedeem(data.points, v.cost)) return;
    update({ points: data.points - v.cost, redeemed: data.redeemed + v.cost });
    setJustRedeemed(v);
    window.setTimeout(() => setJustRedeemed(null), 3500);
  }

  return (
    <div className="mx-auto max-w-5xl">
      <SectionTitle
        eyebrow="Modul"
        title="Habit & Reward Room"
        desc="Rayakan setiap keputusan kecil yang baik. Konsisten menahan diri itu juga prestasi."
      />

      {/* Kartu poin */}
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <Card tone="honey" className="sm:col-span-1">
          <div className="flex items-center gap-3">
            <span className="text-4xl" aria-hidden="true">⭐</span>
            <div>
              <p className="text-sm font-bold text-honey-700">Poin hemat</p>
              <p className="tnum text-3xl font-extrabold tracking-tight">{data.points}</p>
            </div>
          </div>
          <p className="mt-2 text-xs text-ink-500">
            +50 per pembelian yang dibatalkan setelah jeda.
          </p>
        </Card>

        <Card className="sm:col-span-2">
          <div className="flex items-start gap-3">
            <Mascot mood="senang" size={72} />
            <div>
              <p className="font-extrabold text-ink-900">Kamu udah nahan diri {cancelledTotal}×</p>
              <p className="mt-1 text-sm text-ink-500">
                Total ± <strong className="tnum text-ink-900">{savedTotal.toLocaleString("id-ID")}</strong>{" "}
                rupiah yang berhasil kamu tahan. Nggak buru-buru itu keren.
              </p>
            </div>
          </div>
        </Card>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {/* Pencapaian harian */}
        <Card>
          <SectionTitle title="Pencapaian harian" desc="Satu cap per hari, cukup." />
          <div className="mt-4 flex items-center justify-between rounded-2xl bg-cream-100 p-4">
            <div>
              <p className="font-extrabold text-ink-900">
                {achievedToday ? "Tercapai hari ini ✓" : "Belum tercapai hari ini"}
              </p>
              <p className="text-sm text-ink-500">
                Berhasil menahan satu godaan belanja di Vault.
              </p>
            </div>
            <Badge tone={achievedToday ? "safe" : "neutral"}>
              {achievedToday ? <IconCheck size={13} /> : null}
              {achievedToday ? "Sudah dicap" : "Menunggu"}
            </Badge>
          </div>

          <ul className="mt-4 space-y-2">
            {data.achievements.length === 0 && (
              <li className="rounded-xl bg-cream-100 px-4 py-6 text-center text-sm text-ink-500">
                Belum ada cap. Mulai dengan menahan satu barang di Vault 🌱
              </li>
            )}
            {data.achievements.map((a) => (
              <li key={a.id} className="flex items-center gap-3 rounded-2xl border border-cream-200 px-4 py-2.5">
                <span className="text-xl" aria-hidden="true">{a.emoji}</span>
                <span className="flex-1 font-bold text-ink-900">{a.label}</span>
                <span className="text-xs text-ink-500">{a.date}</span>
              </li>
            ))}
          </ul>
        </Card>

        {/* Tukar poin */}
        <div>
          <SectionTitle title="Tukar jadi voucer investasi" />
          <p className="mt-1 flex items-center gap-1.5 text-xs font-bold text-warn-500">
            <IconSparkle size={14} /> {REDEEMED_VOUCHER_LABEL}
          </p>
          <div className="mt-3 space-y-3">
            {VOUCHERS.map((v) => {
              const ok = canRedeem(data.points, v.cost);
              return (
                <Card key={v.id} padded className="flex items-center gap-3 !p-4">
                  <span className="text-3xl" aria-hidden="true">{v.emoji}</span>
                  <div className="min-w-0 flex-1">
                    <p className="font-extrabold text-ink-900">{v.name}</p>
                    <p className="text-xs text-ink-500">{v.desc}</p>
                  </div>
                  <div className="text-right">
                    <p className="tnum text-sm font-extrabold text-honey-700">{v.cost} poin</p>
                    <Button
                      size="sm"
                      variant="honey"
                      disabled={!ok}
                      onClick={() => redeem(v)}
                      className="mt-1"
                    >
                      Tukar
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-ink-500">
            Poin yang sudah ditukar: <strong className="tnum">{data.redeemed}</strong> poin.
          </p>
        </div>
      </div>

      {/* Notifikasi tukar */}
      {justRedeemed && (
        <div
          role="status"
          className="animate-pop-in fixed inset-x-4 bottom-24 z-50 mx-auto max-w-md rounded-2xl bg-ink-900 px-5 py-4 text-white shadow-pop sm:bottom-8"
        >
          <p className="flex items-center gap-2 font-extrabold">
            <IconCheck size={18} className="text-honey-300" />
            Voucer “{justRedeemed.name}” ditukar! 🎉
          </p>
          <p className="mt-1 text-sm text-white/80">
            {REDEEMED_VOUCHER_LABEL} Ini hanya perayaan keberhasilanmu menahan diri.
          </p>
        </div>
      )}
    </div>
  );
}
