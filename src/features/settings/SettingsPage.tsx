import { useState } from "react";
import { useStore } from "@/app/store";
import { Button } from "@/core/components/Button";
import { Card, SectionTitle } from "@/core/components/Card";
import { Field, TextInput } from "@/core/components/Field";
import { Badge } from "@/core/components/Badge";
import { formatRupiah } from "@/core/utils/format";
import { IconCheck } from "@/core/components/icons";

export default function SettingsPage() {
  const { data, update, resetData, loadDataContoh } = useStore();
  const p = data.profile;

  const [name, setName] = useState(p?.name ?? "");
  const [hourly, setHourly] = useState(p ? String(p.hourlyIncome) : "");
  const [balance, setBalance] = useState(p ? String(p.balance) : "");
  const [reserved, setReserved] = useState(p ? String(p.reserved) : "");
  const [limit, setLimit] = useState(p ? String(p.paylaterLimit) : "");
  const [saved, setSaved] = useState(false);

  const num = (s: string) => Number(s.replace(/[^\d]/g, "")) || 0;

  function save() {
    if (!p) return;
    update({
      profile: {
        ...p,
        name: name.trim() || p.name,
        hourlyIncome: num(hourly),
        balance: num(balance),
        reserved: num(reserved),
        paylaterLimit: num(limit),
      },
    });
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  function toggleReduceMotion() {
    update({ reduceMotion: !data.reduceMotion });
  }

  return (
    <div className="mx-auto max-w-2xl">
      <SectionTitle
        eyebrow="Pengaturan"
        title="Profil & preferensi"
        desc="Sesuaikan data dirimu. Semua tersimpan hanya di perangkat ini."
      />

      <Card className="mt-6">
        <h2 className="text-lg font-extrabold tracking-tight">Data keuangan</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <Field label="Nama panggilan">
            {(id) => (
              <TextInput id={id} value={name} onChange={(e) => setName(e.target.value)} />
            )}
          </Field>
          <Field label="Penghasilan per jam (Rp)" hint="Dipakai untuk konversi jam kerja">
            {(id) => (
              <TextInput id={id} inputMode="numeric" value={hourly} onChange={(e) => setHourly(e.target.value)} />
            )}
          </Field>
          <Field label="Saldo (Rp)">
            {(id) => (
              <TextInput id={id} inputMode="numeric" value={balance} onChange={(e) => setBalance(e.target.value)} />
            )}
          </Field>
          <Field label="Dana disisihkan (Rp)">
            {(id) => (
              <TextInput id={id} inputMode="numeric" value={reserved} onChange={(e) => setReserved(e.target.value)} />
            )}
          </Field>
          <Field label="Total limit PayLater (Rp)">
            {(id) => (
              <TextInput id={id} inputMode="numeric" value={limit} onChange={(e) => setLimit(e.target.value)} />
            )}
          </Field>
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Button onClick={save}>Simpan perubahan</Button>
          {saved && (
            <span className="flex items-center gap-1 text-sm font-bold text-teal-600">
              <IconCheck size={16} /> Tersimpan!
            </span>
          )}
        </div>
      </Card>

      <Card className="mt-5">
        <h2 className="text-lg font-extrabold tracking-tight">Aksesibilitas</h2>
        <label className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-cream-100 p-4">
          <span>
            <span className="block font-bold text-ink-900">Kurangi animasi</span>
            <span className="text-sm text-ink-500">
              Matikan animasi timer, maskot, dan transisi.
            </span>
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={data.reduceMotion}
            onClick={toggleReduceMotion}
            className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
              data.reduceMotion ? "bg-teal-500" : "bg-ink-300"
            }`}
          >
            <span
              className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all ${
                data.reduceMotion ? "left-6" : "left-1"
              }`}
            />
          </button>
        </label>
      </Card>

      <Card className="mt-5">
        <h2 className="text-lg font-extrabold tracking-tight">Data</h2>
        <p className="mt-1 text-sm text-ink-500">
          Punya {formatRupiah(data.points).replace("Rp", "")} poin,{" "}
          {data.bills.length} tagihan, {data.expenses.length} catatan pengeluaran.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={loadDataContoh}>
            Muat data contoh (Nadia)
          </Button>
          <Button variant="danger" onClick={resetData}>
            Reset semua data
          </Button>
        </div>
        {data.reduceMotion && (
          <p className="mt-3 flex items-center gap-2 text-xs font-bold text-teal-700">
            <Badge tone="safe">Aktif</Badge> Animasi sedang diminimalkan.
          </p>
        )}
      </Card>
    </div>
  );
}
