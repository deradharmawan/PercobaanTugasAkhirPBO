import { useEffect, useMemo, useState } from "react";
import type { CooldownSession } from "@/features/cooling_off/data/session";
import {
  cooldownSeconds,
  formatCountdown,
  mascotLineFor,
  secondsLeft,
} from "@/features/cooling_off/domain/cooldown";
import { TimerRing } from "@/features/cooling_off/presentation/TimerRing";
import { Card } from "@/core/components/Card";
import { Mascot } from "@/core/components/Mascot";
import { Button } from "@/core/components/Button";
import { formatRupiah } from "@/core/utils/format";

interface Props {
  session: CooldownSession;
  demo: boolean;
  onFinish: () => void;
  onCancel: () => void;
}

/** Timer jeda berjalan: animasi menenangkan, pesan maskot, tombol beli nonaktif. */
export function RunningTimer({ session, demo, onFinish, onCancel }: Props) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => {
      const n = Date.now();
      setNow(n);
      if (n >= session.endsAt) {
        window.clearInterval(t);
        onFinish();
      }
    }, 250);
    return () => window.clearInterval(t);
  }, [session.endsAt, onFinish]);

  const total = cooldownSeconds(demo) * 1000;
  const elapsed = Math.min(total, now - session.startedAt);
  const remaining = secondsLeft(session.endsAt, now);
  const progress = total > 0 ? elapsed / total : 0;
  const line = mascotLineFor(Math.floor(elapsed / 1000));
  const isDone = remaining <= 0;

  const mood = useMemo(() => (isDone ? "senang" : "tenang"), [isDone]);

  return (
    <Card className="mt-6 flex flex-col items-center py-8 text-center">
      <div className="animate-breathe">
        <Mascot mood={mood} size={84} />
      </div>

      <h2 className="mt-3 text-2xl font-extrabold tracking-tight">
        {isDone ? "Jeda selesai!" : "Tarik napas…"}
      </h2>

      <p className="mt-1 max-w-md text-sm text-ink-500">
        <span className="font-bold text-ink-900">{session.name}</span> —{" "}
        <span className="tnum font-bold">{formatRupiah(session.price)}</span>. Kamu nggak harus
        buru-buru memutuskan.
      </p>

      <div className="mt-6">
        <TimerRing
          progress={isDone ? 1 : progress}
          label={isDone ? "00:00" : formatCountdown(remaining)}
          ariaLabel={`Sisa waktu jeda ${formatCountdown(remaining)}`}
          color={isDone ? "var(--color-teal-500)" : "var(--color-coral-500)"}
        />
      </div>

      <p
        className="mt-5 min-h-10 max-w-sm text-sm font-semibold text-ink-700"
        aria-live="polite"
      >
        “{line}”
      </p>

      <div className="mt-5 flex items-center gap-3">
        <Button variant="coral" size="lg" disabled={!isDone} onClick={onFinish}>
          {isDone ? "Pilih langkahku" : "Tombol beli belum aktif"}
        </Button>
      </div>

      <button
        onClick={onCancel}
        className="mt-4 text-xs font-bold text-ink-500 underline-offset-2 hover:text-ink-700 hover:underline"
      >
        Batalkan jeda & kembali
      </button>
    </Card>
  );
}
