import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useStore } from "@/app/store";
import { Badge } from "@/core/components/Badge";
import { ButtonLink } from "@/core/components/Button";
import { Card, SectionTitle } from "@/core/components/Card";
import { Mascot, moodFromStatus } from "@/core/components/Mascot";
import { IconClock, IconAlert, IconArrowRight, IconCheck } from "@/core/components/icons";
import { STATUS_LABEL } from "@/core/constants/rules";
import { daysUntil, formatRupiah } from "@/core/utils/format";
import {
  emotionTotals,
  healthStatus,
  monthSpending,
  remainingLimit,
  safeBalance,
  upcomingBills,
} from "@/features/dashboard/domain/finance";
import { EmotionChart } from "@/features/dashboard/presentation/EmotionChart";

export default function DashboardPage() {
  const { data } = useStore();
  const status = healthStatus(data);
  const safe = safeBalance(data);
  const limit = remainingLimit(data);
  const upcoming = useMemo(() => upcomingBills(data.bills, 3), [data.bills]);
  const buckets = useMemo(() => emotionTotals(data.expenses, true), [data.expenses]);
  const spending = monthSpending(data.expenses);

  const statusTone =
    status === "aman" ? "safe" : status === "waspada" ? "warn" : "danger";
  const statusIcon =
    status === "aman" ? <IconCheck size={14} /> : <IconAlert size={14} />;

  const greetings = ["Halo", "Hai", "Apa kabar"];
  const greet = greetings[new Date().getDate() % greetings.length];

  return (
    <div className="mx-auto max-w-6xl">
      {/* Sapa + status */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm text-ink-500">
            {greet}, <span className="font-bold text-ink-900">{data.profile?.name}</span> 👋
          </p>
          <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Keuanganmu hari ini
          </h1>
        </div>
        <Badge tone={statusTone}>
          {statusIcon}
          {STATUS_LABEL[status]}
        </Badge>
      </div>

      {/* Kartu angka utama */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Card tone="teal">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-teal-700">Saldo aman</p>
            <span aria-hidden="true" className="text-2xl">🛡️</span>
          </div>
          <p className={`tnum mt-2 text-3xl font-extrabold tracking-tight ${safe < 0 ? "text-coral-600" : "text-ink-900"}`}>
            {formatRupiah(safe)}
          </p>
          <p className="mt-1 text-xs text-ink-500">
            Saldo {formatRupiah(data.profile?.balance ?? 0)} − disisihkan{" "}
            {formatRupiah(data.profile?.reserved ?? 0)} − tagihan 30 hari.
          </p>
        </Card>

        <Card tone="grape">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-grape-700">Sisa limit PayLater</p>
            <span aria-hidden="true" className="text-2xl">💳</span>
          </div>
          <p className="tnum mt-2 text-3xl font-extrabold tracking-tight text-ink-900">
            {formatRupiah(limit)}
          </p>
          <p className="mt-1 text-xs text-ink-500">
            dari total {formatRupiah(data.profile?.paylaterLimit ?? 0)}.
          </p>
        </Card>
      </div>

      {/* Maskot + status */}
      <Card className="mt-4 flex flex-col items-center gap-4 sm:flex-row">
        <div className={status === "aman" ? "animate-float-soft" : ""}>
          <Mascot mood={moodFromStatus(status)} size={120} />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <p className="text-lg font-extrabold tracking-tight">
            {status === "aman"
              ? "Dompetmu aman terkendali 🎉"
              : status === "waspada"
                ? "Sedikit menipis, tapi masih bisa diatur"
                : "Yuk, pelan-pelan kita bereskan"}
          </p>
          <p className="mt-1 max-w-md text-sm text-ink-500">
            {status === "aman"
              ? "Saldo aman dan sisa limit masih lega. Terus jaga kebiasaan baikmu!"
              : status === "waspada"
                ? "Coba cek tagihan terdekat atau tahan dulu barang yang belum perlu."
                : "Ada tagihan lewat tempo atau saldo aman minus. Fokus lunasi dulu, ya."}
          </p>
        </div>
        <ButtonLink to="/vault" variant="coral" size="lg">
          <IconClock size={20} /> Mulai jeda belanja
        </ButtonLink>
      </Card>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {/* Grafik emosi */}
        <Card>
          <SectionTitle
            title="Emosi pengeluaranmu"
            desc={`Bulan ini total ${formatRupiah(spending)}. Nggak apa-apa, ini cuma data.`}
          />
          <div className="mt-4">
            <EmotionChart buckets={buckets} />
          </div>
        </Card>

        {/* Tagihan terdekat */}
        <Card>
          <div className="flex items-center justify-between">
            <SectionTitle title="Tagihan terdekat" />
            <Link
              to="/paylater"
              className="text-sm font-bold text-grape-600 hover:underline"
            >
              Semua →
            </Link>
          </div>
          {upcoming.length === 0 ? (
            <p className="mt-4 rounded-xl bg-cream-100 px-4 py-6 text-center text-sm text-ink-500">
              Tidak ada tagihan belum lunas. Lega banget 😮‍💨
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {upcoming.map((b) => {
                const d = daysUntil(b.dueDate);
                return (
                  <li
                    key={b.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-cream-200 bg-white px-4 py-3"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-ink-900">{b.platform}</p>
                      <p className="tnum text-sm text-ink-500">{formatRupiah(b.amount)}</p>
                    </div>
                    {d < 0 ? (
                      <Badge tone="danger">Lewat {Math.abs(d)} hari</Badge>
                    ) : d === 0 ? (
                      <Badge tone="danger">Hari ini!</Badge>
                    ) : d <= 3 ? (
                      <Badge tone="warn">{d} hari lagi</Badge>
                    ) : (
                      <Badge tone="neutral">{d} hari lagi</Badge>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </Card>
      </div>

      {/* Pintasan cepat */}
      <div className="mt-6 grid gap-3 sm:grid-cols-3">
        <QuickLink
          to="/vault"
          emoji="⏸️"
          title="Cooling-Off Vault"
          desc="Jeda 15 menit sebelum checkout."
          color="bg-coral-50 border-coral-100"
        />
        <QuickLink
          to="/paylater"
          emoji="📅"
          title="PayLater Hub"
          desc="Rekap & kalender jatuh tempo."
          color="bg-grape-50 border-grape-100"
        />
        <QuickLink
          to="/rewards"
          emoji="🏆"
          title="Habit & Reward"
          desc={`${data.points} poin hemat terkumpul.`}
          color="bg-honey-50 border-honey-100"
        />
      </div>
    </div>
  );
}

function QuickLink({
  to,
  emoji,
  title,
  desc,
  color,
}: {
  to: string;
  emoji: string;
  title: string;
  desc: string;
  color: string;
}) {
  return (
    <Link
      to={to}
      className={`group flex items-center gap-3 rounded-2xl border-2 p-4 transition-transform hover:-translate-y-0.5 ${color}`}
    >
      <span className="text-3xl" aria-hidden="true">
        {emoji}
      </span>
      <span className="min-w-0">
        <span className="block font-extrabold text-ink-900">{title}</span>
        <span className="block text-xs text-ink-500">{desc}</span>
      </span>
      <IconArrowRight
        size={18}
        className="ml-auto shrink-0 text-ink-400 opacity-0 transition-opacity group-hover:opacity-100"
      />
    </Link>
  );
}
