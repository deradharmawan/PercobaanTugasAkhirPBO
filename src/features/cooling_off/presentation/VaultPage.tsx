import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/app/store";
import { Button } from "@/core/components/Button";
import { Badge } from "@/core/components/Badge";
import { Card, SectionTitle } from "@/core/components/Card";
import { Field, TextInput } from "@/core/components/Field";
import { Mascot } from "@/core/components/Mascot";
import { IconClock, IconHeart, IconCheck, IconX } from "@/core/components/icons";
import { POINTS_PER_CANCEL, PAYMENT_METHODS, type PaymentMethod } from "@/core/constants/rules";
import { formatRupiah, todayISO } from "@/core/utils/format";
import { newId } from "@/core/utils/id";
import { computeImpact, workHoursLabel } from "@/features/cooling_off/domain/cooldown";
import { loadSession, saveSession, type CooldownSession } from "@/features/cooling_off/data/session";
import { RunningTimer } from "@/features/cooling_off/presentation/RunningTimer";


export default function VaultPage() {
  const { data, update, demo } = useStore();
  const navigate = useNavigate();

  // Ambil sesi tersimpan saat mount; jika sudah lewat, tampilkan ringkasannya.
  const [session, setSession] = useState<CooldownSession | null>(() => loadSession());
  const [ended, setEnded] = useState<CooldownSession | null>(
    () => {
      const s = loadSession();
      return s && Date.now() >= s.endsAt ? s : null;
    },
  );

  // Form input
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [price, setPrice] = useState("");
  const [method, setMethod] = useState<PaymentMethod>("saldo");

  const priceNum = Number(price.replace(/[^\d]/g, "")) || 0;
  const hourly = data.profile?.hourlyIncome ?? 0;
  const impact = useMemo(() => computeImpact(data, priceNum, method), [data, priceNum, method]);
  const ready = name.trim().length > 0 && priceNum > 0;

  function start() {
    if (!ready) return;
    const durationMs = demo ? 15_000 : 15 * 60_000;
    const s: CooldownSession = {
      id: newId("c"),
      name: name.trim(),
      url: url.trim(),
      price: priceNum,
      method,
      startedAt: Date.now(),
      endsAt: Date.now() + durationMs,
    };
    saveSession(s);
    setSession(s);
    setEnded(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleOutcome(outcome: "cancelled" | "bought" | "wishlist") {
    if (!session) return;
    const finalItem = {
      id: session.id,
      name: session.name,
      url: session.url,
      price: session.price,
      method: session.method,
      createdAt: session.startedAt,
      outcome,
    };

    if (outcome === "cancelled") {
      const iso = todayISO();
      const hasTodayCap = data.achievements.some((a) => a.date === iso);
      update({
        points: data.points + POINTS_PER_CANCEL,
        coolingHistory: [finalItem, ...data.coolingHistory],
        achievements: hasTodayCap
          ? data.achievements
          : [
              { id: newId("a"), label: `Menahan diri dari ${session.name}`, emoji: "🧘", date: iso },
              ...data.achievements,
            ],
      });
    } else if (outcome === "wishlist") {
      update({
        coolingHistory: [finalItem, ...data.coolingHistory],
        wishlist: [
          { id: newId("w"), name: session.name, url: session.url, price: session.price, addedAt: Date.now() },
          ...data.wishlist,
        ],
      });
    } else {
      // Tetap beli: catat pengeluaran dengan label emosi (ditanya setelahnya), tanpa menghakimi.
      update({
        coolingHistory: [finalItem, ...data.coolingHistory],
      });
      saveSession(null);
      setSession(null);
      setEnded(null);
      navigate("/vault/buy", { state: { session } });
      return;
    }

    saveSession(null);
    setSession(null);
    setEnded(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Ringkasan selesai: tombol cepat
  const summary = ended;

  return (
    <div className="mx-auto max-w-3xl">
      <SectionTitle
        eyebrow="Fitur utama"
        title="Cooling-Off Vault"
        desc="Tempat mendinginkan keputusan belanja. Kasih jeda 15 menit — bukan larangan, cuma ruang buat mikir jernih."
      />

      {session && Date.now() < session.endsAt && (
        <RunningTimer
          session={session}
          demo={demo}
          onFinish={() => setEnded(session)}
          onCancel={() => {
            saveSession(null);
            setSession(null);
          }}
        />
      )}

      {summary && (
        <Card className="mt-6 animate-pop-in">
          <div className="flex flex-col items-center text-center">
            <Mascot mood="tenang" size={96} />
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight">Jeda selesai 🌿</h2>
            <p className="mt-1 max-w-md text-sm text-ink-500">
              <strong className="text-ink-900">{summary.name}</strong> —{" "}
              <span className="tnum font-bold">{formatRupiah(summary.price)}</span>. Sekarang
              keputusan ada di tanganmu.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <Button variant="secondary" onClick={() => handleOutcome("cancelled")}>
                <IconX size={18} /> Batalkan
              </Button>
              <Button variant="secondary" onClick={() => handleOutcome("wishlist")}>
                <IconHeart size={18} /> Simpan ke wishlist
              </Button>
              <Button variant="coral" onClick={() => handleOutcome("bought")}>
                Tetap beli
              </Button>
            </div>
            <p className="mt-3 text-xs text-ink-500">
              Batalkan = dapat <Badge tone="honey">+{POINTS_PER_CANCEL} poin</Badge> hemat.
            </p>
          </div>
        </Card>
      )}

      {!session && !summary && (
        <Card className="mt-6">
          <h2 className="text-lg font-extrabold tracking-tight">Barang apa yang menggoda? 🛒</h2>
          <p className="mt-1 text-sm text-ink-500">
            Isi data barangnya. Tautan hanya disimpan, tidak kami buka atau telusuri.
          </p>

          <div className="mt-5 grid gap-4">
            <Field label="Nama barang">
              {(id) => (
                <TextInput
                  id={id}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Misal: Sepatu lari diskon 40%"
                />
              )}
            </Field>
            <Field label="Tautan produk (opsional)">
              {(id) => (
                <TextInput
                  id={id}
                  type="url"
                  inputMode="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://…"
                />
              )}
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Harga (Rp)">
                {(id) => (
                  <TextInput
                    id={id}
                    inputMode="numeric"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="620000"
                  />
                )}
              </Field>
              <Field label="Mau bayar pakai apa?">
                {(id) => (
                  <div id={id} className="flex rounded-xl border-2 border-cream-200 p-1" role="radiogroup" aria-label="Metode pembayaran">
                    {PAYMENT_METHODS.map((m) => (
                      <button
                        key={m}
                        role="radio"
                        aria-checked={method === m}
                        onClick={() => setMethod(m)}
                        className={`flex-1 rounded-lg py-2 text-sm font-bold capitalize transition-colors ${
                          method === m ? "bg-coral-500 text-white" : "text-ink-700 hover:bg-cream-100"
                        }`}
                      >
                        {m === "saldo" ? "Saldo" : "PayLater"}
                      </button>
                    ))}
                  </div>
                )}
              </Field>
            </div>
          </div>

          {priceNum > 0 && hourly > 0 && (
            <div className="mt-5 animate-rise-in rounded-bubble bg-coral-50 p-4">
              <p className="text-sm font-bold text-coral-700">Waktu kamu sepadan 💭</p>
              <p className="mt-1 text-ink-900">
                Barang ini setara{" "}
                <strong className="text-lg font-extrabold text-coral-600">
                  {workHoursLabel(priceNum, hourly)} jam
                </strong>{" "}
                kerja kamu.
              </p>
            </div>
          )}

          {/* Visual dampak */}
          {priceNum > 0 && (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <ImpactRow
                label="Saldo aman"
                before={impact.safeBefore}
                after={impact.safeAfter}
                affected={method === "saldo"}
              />
              <ImpactRow
                label="Sisa limit PayLater"
                before={impact.limitBefore}
                after={impact.limitAfter}
                affected={method === "paylater"}
              />
            </div>
          )}

          <div className="mt-6 flex items-center gap-3">
            <Button variant="coral" size="lg" fullWidth disabled={!ready} onClick={start}>
              <IconClock size={20} /> Mulai jeda {demo ? "15 detik" : "15 menit"}
            </Button>
          </div>
        </Card>
      )}

      {/* Riwayat singkat */}
      {data.coolingHistory.length > 0 && (
        <div className="mt-8">
          <SectionTitle title="Riwayat jeda" />
          <ul className="mt-3 space-y-2">
            {data.coolingHistory.slice(0, 5).map((item) => (
              <li key={item.id}>
                <Card padded className="flex items-center justify-between gap-3 !p-4">
                  <div className="min-w-0">
                    <p className="truncate font-bold text-ink-900">{item.name}</p>
                    <p className="tnum text-sm text-ink-500">{formatRupiah(item.price)}</p>
                  </div>
                  {item.outcome === "cancelled" ? (
                    <Badge tone="safe">
                      <IconCheck size={14} /> Dibatalkan
                    </Badge>
                  ) : item.outcome === "wishlist" ? (
                    <Badge tone="grape">
                      <IconHeart size={14} /> Wishlist
                    </Badge>
                  ) : (
                    <Badge tone="neutral">Dibeli</Badge>
                  )}
                </Card>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ImpactRow({
  label,
  before,
  after,
  affected,
}: {
  label: string;
  before: number;
  after: number;
  affected: boolean;
}) {
  const delta = before - after;
  return (
    <div
      className={`rounded-2xl border-2 p-4 ${affected ? "border-coral-300 bg-coral-50" : "border-cream-200 bg-white"}`}
    >
      <p className="text-sm font-bold text-ink-700">{label}</p>
      <div className="mt-2 flex items-end justify-between gap-2">
        <div>
          <p className="text-xs text-ink-500">Sekarang</p>
          <p className="tnum text-lg font-extrabold text-ink-900">{formatRupiah(before)}</p>
        </div>
        {affected && (
          <>
            <p className="pb-1 text-lg font-bold text-coral-500">→</p>
            <div className="text-right">
              <p className="text-xs text-coral-600">Kalau dibeli</p>
              <p className="tnum text-lg font-extrabold text-coral-600">{formatRupiah(after)}</p>
            </div>
          </>
        )}
      </div>
      {affected && (
        <p className="mt-2 text-xs font-semibold text-coral-700">
          − {formatRupiah(delta)} dari {label.toLowerCase()}
        </p>
      )}
    </div>
  );
}
