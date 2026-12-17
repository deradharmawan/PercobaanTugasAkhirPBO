import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useStore } from "@/app/store";
import { Button } from "@/core/components/Button";
import { Card, SectionTitle } from "@/core/components/Card";
import { Mascot } from "@/core/components/Mascot";
import { EMOTION_LABELS, type EmotionLabel } from "@/core/constants/rules";
import { formatRupiah, todayISO } from "@/core/utils/format";
import { newId } from "@/core/utils/id";
import type { CooldownSession } from "@/features/cooling_off/data/session";

/** Layar pasca "Tetap beli": catat pengeluaran + label emosi, tanpa menghakimi. */
export default function BuyPage() {
  const { data, update } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const session = (location.state as { session?: CooldownSession } | null)?.session;
  const [emotion, setEmotion] = useState<EmotionLabel | null>(null);

  if (!session) {
    return (
      <div className="mx-auto max-w-2xl">
        <Card className="mt-8 text-center">
          <p className="text-ink-500">Tidak ada sesi pembelian yang berjalan.</p>
          <Button className="mt-4" onClick={() => navigate("/vault")}>
            Kembali ke Vault
          </Button>
        </Card>
      </div>
    );
  }

  function record() {
    update({
      expenses: [
        {
          id: newId("e"),
          name: session!.name,
          price: session!.price,
          method: session!.method,
          emotion: emotion ?? "biasa saja",
          date: todayISO(),
          afterCooldown: true,
        },
        ...data.expenses,
      ],
    });
    navigate("/dashboard");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <SectionTitle eyebrow="Tanpa penghakiman" title="Oke, kamu membelinya 🙌" />

      <Card className="mt-6 animate-rise-in">
        <div className="flex items-start gap-3">
          <Mascot mood="tenang" size={64} />
          <div>
            <p className="font-bold text-ink-900">{session.name}</p>
            <p className="tnum text-lg font-extrabold text-coral-600">
              {formatRupiah(session.price)}
            </p>
            <p className="mt-1 text-sm text-ink-500">
              Yang penting keputusan ini diambil dengan sadar. Gimana rasanya sekarang?
            </p>
          </div>
        </div>

        <fieldset className="mt-5">
          <legend className="text-sm font-bold text-ink-700">Label emosi (boleh apa adanya)</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {EMOTION_LABELS.map((e) => (
              <button
                key={e}
                type="button"
                aria-pressed={emotion === e}
                onClick={() => setEmotion(e)}
                className={`rounded-full border-2 px-3.5 py-1.5 text-sm font-bold capitalize transition-colors ${
                  emotion === e
                    ? "border-coral-500 bg-coral-50 text-coral-700"
                    : "border-cream-200 text-ink-700 hover:border-ink-300"
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </fieldset>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-end">
          <Button variant="ghost" onClick={() => navigate("/vault")}>
            Kembali
          </Button>
          <Button variant="coral" onClick={record}>
            Simpan pengeluaran
          </Button>
        </div>
      </Card>
    </div>
  );
}
