import { useState } from "react";
import { useStore } from "@/app/store";
import { Badge } from "@/core/components/Badge";
import { Button } from "@/core/components/Button";
import { Card, SectionTitle } from "@/core/components/Card";
import { Field, TextInput } from "@/core/components/Field";
import { IconBell, IconCheck, IconEdit, IconPlus, IconTrash, IconX, IconAlert } from "@/core/components/icons";
import { formatRupiah, isoDaysFromToday, todayISO } from "@/core/utils/format";
import { newId } from "@/core/utils/id";
import type { PayLaterBill } from "@/core/constants/types";
import {
  billsNeedingAttention,
  reminderLevel,
  REMINDER_TEXT,
  REMINDER_TONE,
} from "@/features/paylater_tracker/domain/calendar";
import { platformRecap } from "@/features/dashboard/domain/finance";
import { DueCalendar } from "@/features/paylater_tracker/presentation/DueCalendar";

export default function PayLaterPage() {
  const { data, update } = useStore();
  const [editing, setEditing] = useState<PayLaterBill | null>(null);
  const [adding, setAdding] = useState(false);

  // Form state
  const [platform, setPlatform] = useState("");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState(isoDaysFromToday(14));
  const [formError, setFormError] = useState("");

  const attention = billsNeedingAttention(data.bills);
  const recap = platformRecap(data.bills);
  const amountNum = Number(amount.replace(/[^\d]/g, "")) || 0;

  function openAdd() {
    setEditing(null);
    setAdding(true);
    setPlatform("");
    setAmount("");
    setDueDate(isoDaysFromToday(14));
    setFormError("");
  }

  function openEdit(bill: PayLaterBill) {
    setEditing(bill);
    setAdding(true);
    setPlatform(bill.platform);
    setAmount(String(bill.amount));
    setDueDate(bill.dueDate);
    setFormError("");
  }

  function closeForm() {
    setAdding(false);
    setEditing(null);
  }

  function submit() {
    if (!platform.trim() || amountNum <= 0 || !dueDate) {
      setFormError("Platform, nominal, dan tanggal jatuh tempo wajib diisi.");
      return;
    }
    if (editing) {
      update({
        bills: data.bills.map((b) =>
          b.id === editing.id
            ? { ...b, platform: platform.trim(), amount: amountNum, dueDate }
            : b,
        ),
      });
    } else {
      update({
        bills: [
          { id: newId("b"), platform: platform.trim(), amount: amountNum, dueDate, paid: false },
          ...data.bills,
        ],
      });
    }
    closeForm();
  }

  function remove(id: string) {
    update({ bills: data.bills.filter((b) => b.id !== id) });
  }

  function togglePaid(id: string) {
    update({
      bills: data.bills.map((b) => (b.id === id ? { ...b, paid: !b.paid } : b)),
    });
  }

  const unpaidTotal = data.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);

  return (
    <div className="mx-auto max-w-6xl">
      <SectionTitle
        eyebrow="Modul"
        title="PayLater Hub"
        desc="Rekap tagihan lintas platform, kalender jatuh tempo, dan pengingat dalam website — biar nggak kena denda."
      />

      {/* Pengingat */}
      {attention.length > 0 && (
        <Card className="mt-5 border-warn-500/40 bg-[#fff7e8]">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-warn-500" aria-hidden="true">
              <IconBell size={24} />
            </span>
            <div>
              <h2 className="font-extrabold text-ink-900">
                {attention.length} tagihan butuh perhatian
              </h2>
              <ul className="mt-1.5 space-y-1 text-sm text-ink-700">
                {attention.map((b) => {
                  const lv = reminderLevel(b.dueDate);
                  return (
                    <li key={b.id} className="flex items-center gap-2">
                      <IconAlert size={15} className="shrink-0 text-warn-500" />
                      <span>
                        <strong>{b.platform}</strong> · {formatRupiah(b.amount)} ·{" "}
                        {REMINDER_TEXT[lv]}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* Rekap platform */}
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <Card tone="grape" padded className="p-5">
          <p className="text-sm font-bold text-grape-700">Total belum lunas</p>
          <p className="tnum mt-1 text-2xl font-extrabold tracking-tight">{formatRupiah(unpaidTotal)}</p>
        </Card>
        {recap.map((r) => (
          <Card key={r.platform} padded className="p-5">
            <p className="font-extrabold text-ink-900">{r.platform}</p>
            <p className="tnum mt-1 text-xl font-extrabold text-grape-600">
              {formatRupiah(r.unpaid)}
            </p>
            <p className="text-xs text-ink-500">
              {r.count} tagihan · total {formatRupiah(r.total)}
            </p>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_360px]">
        {/* Daftar tagihan */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-extrabold tracking-tight">Daftar tagihan</h2>
            <Button size="sm" variant="grape" onClick={openAdd}>
              <IconPlus size={16} /> Tambah
            </Button>
          </div>

          {adding && (
            <Card className="mt-3 border-grape-200">
              <div className="flex items-center justify-between">
                <h3 className="font-extrabold text-ink-900">
                  {editing ? "Ubah tagihan" : "Tambah tagihan"}
                </h3>
                <button
                  onClick={closeForm}
                  aria-label="Tutup form"
                  className="rounded-lg p-1 text-ink-500 hover:bg-cream-100"
                >
                  <IconX size={18} />
                </button>
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                <Field label="Platform PayLater">
                  {(id) => (
                    <TextInput
                      id={id}
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      placeholder="SPayLater, GoPayLater…"
                    />
                  )}
                </Field>
                <Field label="Nominal (Rp)">
                  {(id) => (
                    <TextInput
                      id={id}
                      inputMode="numeric"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="480000"
                    />
                  )}
                </Field>
                <Field label="Jatuh tempo">
                  {(id) => (
                    <TextInput
                      id={id}
                      type="date"
                      min={todayISO()}
                      value={dueDate}
                      onChange={(e) => setDueDate(e.target.value)}
                    />
                  )}
                </Field>
              </div>
              {formError && <p className="mt-2 text-sm font-semibold text-danger-500">{formError}</p>}
              <div className="mt-4 flex justify-end gap-2">
                <Button variant="ghost" onClick={closeForm}>
                  Batal
                </Button>
                <Button variant="grape" onClick={submit}>
                  {editing ? "Simpan perubahan" : "Simpan tagihan"}
                </Button>
              </div>
            </Card>
          )}

          <ul className="mt-3 space-y-2.5">
            {data.bills.length === 0 && (
              <li className="rounded-xl bg-cream-100 px-4 py-8 text-center text-sm text-ink-500">
                Belum ada tagihan. Tambahkan platform PayLater-mu di atas.
              </li>
            )}
            {data.bills.map((b) => {
              const lv = reminderLevel(b.dueDate);
              return (
                <li key={b.id}>
                  <Card
                    padded
                    className={`flex flex-wrap items-center gap-3 !p-4 ${b.paid ? "opacity-60" : ""}`}
                  >
                    <button
                      onClick={() => togglePaid(b.id)}
                      aria-pressed={b.paid}
                      aria-label={b.paid ? "Tandai belum lunas" : "Tandai lunas"}
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                        b.paid
                          ? "border-teal-500 bg-teal-500 text-white"
                          : "border-ink-300 text-transparent hover:border-teal-500"
                      }`}
                    >
                      <IconCheck size={16} />
                    </button>

                    <div className="min-w-0 flex-1">
                      <p className={`font-extrabold text-ink-900 ${b.paid ? "line-through" : ""}`}>
                        {b.platform}
                      </p>
                      <p className="tnum text-sm text-ink-500">
                        {formatRupiah(b.amount)} · jatuh tempo {b.dueDate}
                      </p>
                    </div>

                    <Badge tone={b.paid ? "neutral" : REMINDER_TONE[lv]}>
                      {b.paid ? "Lunas" : REMINDER_TEXT[lv]}
                    </Badge>

                    <div className="flex gap-1">
                      <button
                        onClick={() => openEdit(b)}
                        aria-label={`Ubah tagihan ${b.platform}`}
                        className="rounded-lg p-2 text-ink-500 hover:bg-cream-100 hover:text-ink-900"
                      >
                        <IconEdit size={17} />
                      </button>
                      <button
                        onClick={() => remove(b.id)}
                        aria-label={`Hapus tagihan ${b.platform}`}
                        className="rounded-lg p-2 text-ink-500 hover:bg-coral-50 hover:text-coral-600"
                      >
                        <IconTrash size={17} />
                      </button>
                    </div>
                  </Card>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Kalender */}
        <div>
          <h2 className="text-lg font-extrabold tracking-tight">Kalender jatuh tempo</h2>
          <Card className="mt-3" padded={false}>
            <DueCalendar bills={data.bills} />
          </Card>
        </div>
      </div>
    </div>
  );
}
