import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "@/app/store";
import { Button } from "@/core/components/Button";
import { Card } from "@/core/components/Card";
import { Field, TextInput } from "@/core/components/Field";
import { Mascot } from "@/core/components/Mascot";
import { IconArrowRight, IconSparkle } from "@/core/components/icons";

type Step = "nama" | "penghasilan" | "dompet";

/** Halaman onboarding: 3 langkah santai, bisa dilewati dengan data contoh. */
export default function OnboardingPage() {
  const { data, update, loadDataContoh } = useStore();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("nama");

  const [name, setName] = useState("");
  const [incomeMode, setIncomeMode] = useState<"jam" | "bulanan">("bulanan");
  const [monthlyIncome, setMonthlyIncome] = useState("");
  const [workHours, setWorkHours] = useState("110");
  const [hourly, setHourly] = useState("");
  const [balance, setBalance] = useState("");
  const [reserved, setReserved] = useState("");
  const [limit, setLimit] = useState("");

  const num = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;
  const effectiveHourly =
    incomeMode === "jam"
      ? num(hourly)
      : num(workHours) > 0
        ? Math.round(num(monthlyIncome) / num(workHours))
        : 0;

  function finish() {
    update({
      onboarded: true,
      profile: {
        name: name.trim() || "Kamu",
        hourlyIncome: effectiveHourly,
        incomeMode,
        monthlyIncome: incomeMode === "bulanan" ? num(monthlyIncome) : effectiveHourly * num(workHours),
        workHoursPerMonth: num(workHours),
        balance: num(balance),
        reserved: num(reserved),
        paylaterLimit: num(limit),
      },
    });
    navigate("/dashboard");
  }

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-5 py-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Mascot mood="senang" size={42} fur="#E8A26D" />
          <p className="text-xl font-extrabold tracking-tight">PausePay</p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            loadDataContoh();
            navigate("/dashboard");
          }}
        >
          Lewati · pakai data contoh
        </Button>
      </div>

      {/* Indikator langkah */}
      <ol className="mt-6 flex items-center gap-2" aria-label="Langkah onboarding">
        {(["nama", "penghasilan", "dompet"] as const).map((s, i) => (
          <li
            key={s}
            aria-current={step === s ? "step" : undefined}
            className={`h-2 flex-1 rounded-full transition-colors ${
              step === s ? "bg-teal-500" : i < ["nama", "penghasilan", "dompet"].indexOf(step) ? "bg-teal-300" : "bg-cream-200"
            }`}
          />
        ))}
      </ol>

      <div className="mt-8">
        {step === "nama" && (
          <Card className="animate-rise-in">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Halo! Siapa nama panggilanmu? 👋
            </h1>
            <p className="mt-1.5 text-sm text-ink-500">
              PausePay nggak akan menghakimi pilihan belanjamu. Kami cuma bantu kasih jeda sebelum
              bayar.
            </p>
            <div className="mt-5">
              <Field label="Nama panggilan">
                {(id) => (
                  <TextInput
                    id={id}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Misal: Nadia"
                    autoFocus
                    onKeyDown={(e) => e.key === "Enter" && setStep("penghasilan")}
                  />
                )}
              </Field>
            </div>
            <div className="mt-5 flex justify-end">
              <Button onClick={() => setStep("penghasilan")}>
                Lanjut <IconArrowRight size={18} />
              </Button>
            </div>
          </Card>
        )}

        {step === "penghasilan" && (
          <Card className="animate-rise-in">
            <h1 className="text-2xl font-extrabold tracking-tight">
              Penghasilanmu sebesar apa? 💰
            </h1>
            <p className="mt-1.5 text-sm text-ink-500">
              Ini dipakai untuk mengubah harga barang jadi <strong>jam kerja</strong> — biar lebih
              terasa nilai uangnya.
            </p>

            <div className="mt-4 flex rounded-xl border-2 border-cream-200 p-1" role="tablist" aria-label="Mode input penghasilan">
              {(["bulanan", "jam"] as const).map((m) => (
                <button
                  key={m}
                  role="tab"
                  aria-selected={incomeMode === m}
                  onClick={() => setIncomeMode(m)}
                  className={`flex-1 rounded-lg py-2 text-sm font-bold capitalize transition-colors ${
                    incomeMode === m ? "bg-teal-500 text-white" : "text-ink-700 hover:bg-cream-100"
                  }`}
                >
                  {m === "bulanan" ? "Bulanan" : "Per jam"}
                </button>
              ))}
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {incomeMode === "bulanan" ? (
                <>
                  <Field label="Penghasilan / uang saku per bulan (Rp)">
                    {(id) => (
                      <TextInput
                        id={id}
                        inputMode="numeric"
                        value={monthlyIncome}
                        onChange={(e) => setMonthlyIncome(e.target.value)}
                        placeholder="2750000"
                      />
                    )}
                  </Field>
                  <Field label="Jam kerja per bulan">
                    {(id) => (
                      <TextInput
                        id={id}
                        inputMode="numeric"
                        value={workHours}
                        onChange={(e) => setWorkHours(e.target.value)}
                        placeholder="110"
                      />
                    )}
                  </Field>
                </>
              ) : (
                <Field label="Penghasilan per jam (Rp)">
                  {(id) => (
                    <TextInput
                      id={id}
                      inputMode="numeric"
                      value={hourly}
                      onChange={(e) => setHourly(e.target.value)}
                      placeholder="25000"
                    />
                  )}
                </Field>
              )}
            </div>

            {effectiveHourly > 0 && (
              <p className="mt-3 flex items-center gap-2 rounded-xl bg-teal-50 px-3.5 py-2.5 text-sm font-semibold text-teal-700">
                <IconSparkle size={18} /> Jadi penghasilanmu ± Rp{effectiveHourly.toLocaleString("id-ID")}
                /jam
              </p>
            )}

            <div className="mt-5 flex justify-between">
              <Button variant="ghost" onClick={() => setStep("nama")}>
                Kembali
              </Button>
              <Button onClick={() => setStep("dompet")} disabled={effectiveHourly <= 0}>
                Lanjut <IconArrowRight size={18} />
              </Button>
            </div>
          </Card>
        )}

        {step === "dompet" && (
          <Card className="animate-rise-in">
            <h1 className="text-2xl font-extrabold tracking-tight">Kondisi dompetmu? 👛</h1>
            <p className="mt-1.5 text-sm text-ink-500">
              Angka-angka ini dipakai untuk menghitung saldo aman dan sisa limit PayLater. Semua
              data tersimpan hanya di perangkatmu.
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Saldo sekarang (Rp)" hint="Di rekening/dompet digital">
                {(id) => (
                  <TextInput id={id} inputMode="numeric" value={balance} onChange={(e) => setBalance(e.target.value)} placeholder="1850000" />
                )}
              </Field>
              <Field label="Dana wajib disisihkan (Rp)" hint="Tabungan, sewa, cicilan tetap">
                {(id) => (
                  <TextInput id={id} inputMode="numeric" value={reserved} onChange={(e) => setReserved(e.target.value)} placeholder="600000" />
                )}
              </Field>
              <Field label="Total limit PayLater (Rp)" hint="Gabungan semua platform">
                {(id) => (
                  <TextInput id={id} inputMode="numeric" value={limit} onChange={(e) => setLimit(e.target.value)} placeholder="4000000" />
                )}
              </Field>
            </div>
            <div className="mt-5 flex justify-between">
              <Button variant="ghost" onClick={() => setStep("penghasilan")}>
                Kembali
              </Button>
              <Button onClick={finish}>Mulai pakai PausePay 🎉</Button>
            </div>
          </Card>
        )}

        {data.onboarded && (
          <p className="mt-4 text-center text-xs text-ink-500">
            Kamu sudah punya data tersimpan — mengisi ulang akan menimpanya.
          </p>
        )}
      </div>
    </main>
  );
}
