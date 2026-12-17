import { Link } from "react-router-dom";
import { useStore } from "@/app/store";
import { ButtonLink } from "@/core/components/Button";
import { Card } from "@/core/components/Card";
import { Mascot } from "@/core/components/Mascot";
import { IconArrowRight, IconClock } from "@/core/components/icons";

const PROBLEMS = [
  { emoji: "🫨", title: "FOMO & diskon", desc: "Flash sale, promo tanggal kembar, dan konten medsos bikin kita beli tanpa mikir." },
  { emoji: "😶‍🌫️", title: "PayLater terasa ringan", desc: "Bayar nanti bikin “sakit bayarnya” hilang — sampai tagihan menumpuk." },
  { emoji: "😵‍💫", title: "Tagihan tersebar", desc: "Banyak platform, banyak tanggal jatuh tempo, mudah lupa, kena denda." },
];

const MODULES = [
  { to: "/dashboard", emoji: "🏠", name: "Dashboard Utama", color: "bg-teal-50 border-teal-100", desc: "Saldo aman, sisa limit, grafik emosi belanja, dan maskot yang paham kondisi dompetmu." },
  { to: "/vault", emoji: "⏸️", name: "Cooling-Off Vault", color: "bg-coral-50 border-coral-100", desc: "Jeda 15 menit sebelum checkout. Harga diubah jadi jam kerja biar nilainya terasa." },
  { to: "/paylater", emoji: "📅", name: "PayLater Hub", color: "bg-grape-50 border-grape-100", desc: "Rekap tagihan lintas platform, kalender jatuh tempo, dan pengingat H-7 hingga lewat tempo." },
  { to: "/rewards", emoji: "🏆", name: "Habit & Reward", color: "bg-honey-50 border-honey-100", desc: "Rayakan setiap berhasil menahan diri dengan poin hemat dan voucer investasi mini." },
];

const STEPS = [
  { n: "01", title: "Kamu tergoda beli", desc: "Lihat barang diskon, langsung pengen checkout." },
  { n: "02", title: "Masuk ke Vault", desc: "Tulis barang + harganya. Lihat setara berapa jam kerjamu." },
  { n: "03", title: "Jeda 15 menit", desc: "Timer berjalan menenangkan, maskot nemenin. Tombol beli belum aktif." },
  { n: "04", title: "Putuskan dengan sadar", desc: "Batal (dapat poin), simpan ke wishlist, atau tetap beli tanpa rasa bersalah." },
];

export default function LandingPage() {
  const { data } = useStore();
  const cta = data.onboarded ? "/dashboard" : "/onboarding";

  return (
    <div className="min-h-dvh bg-cream-50">
      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-cream-200 bg-cream-50/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2.5">
            <Mascot mood="senang" size={40} fur="#E8A26D" />
            <div className="leading-tight">
              <p className="text-lg font-extrabold tracking-tight">PausePay</p>
              <p className="text-[0.7rem] text-ink-500">jeda sebelum bayar</p>
            </div>
          </div>
          <ButtonLink to={cta} size="md">
            Coba sekarang <IconArrowRight size={17} />
          </ButtonLink>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero */}
        <section className="grid items-center gap-8 py-14 sm:py-20 lg:grid-cols-2">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-teal-100 bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-teal-700">
              <IconClock size={15} /> Rem darurat belanja impulsif
            </p>
            <h1 className="mt-5 text-4xl leading-[1.1] font-extrabold tracking-tight text-ink-900 sm:text-5xl">
              Jeda dulu,
              <br />
              <span className="text-coral-500">baru bayar.</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-ink-500">
              PausePay nggak melarang kamu belanja. Kami cuma kasih ruang 15 menit biar keputusan
              diambil dengan sadar — bukan karena FOMO.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink to={cta} size="lg">
                Coba sekarang <IconArrowRight size={19} />
              </ButtonLink>
              <a
                href="#cara-kerja"
                className="inline-flex items-center justify-center rounded-2xl px-6 py-3.5 text-base font-bold text-ink-700 transition-colors hover:bg-cream-100"
              >
                Lihat cara kerja
              </a>
            </div>
            <p className="mt-4 text-xs text-ink-500">
              Tanpa akun · data tersimpan di perangkatmu · 100% simulasi
            </p>
          </div>
          <div className="flex justify-center">
            <div className="animate-float-soft">
              <Mascot mood="tenang" size={220} />
            </div>
          </div>
        </section>

        {/* Masalah */}
        <section aria-labelledby="masalah" className="py-10">
          <h2 id="masalah" className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
            Kenapa kita butuh jeda?
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">
            Belanja sekarang gampang banget — tapi itu justru masalahnya.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-3">
            {PROBLEMS.map((p) => (
              <Card key={p.title} className="text-center">
                <span className="text-4xl" aria-hidden="true">{p.emoji}</span>
                <h3 className="mt-3 font-extrabold text-ink-900">{p.title}</h3>
                <p className="mt-1.5 text-sm text-ink-500">{p.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Cara kerja */}
        <section id="cara-kerja" aria-labelledby="cara" className="py-10">
          <h2 id="cara" className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
            Cara kerjanya
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">
            Empat langkah simpel sebelum kamu checkout.
          </p>
          <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s) => (
              <li key={s.n} className="rounded-card border-2 border-cream-200 bg-white p-5 shadow-soft">
                <p className="tnum text-3xl font-extrabold text-coral-300">{s.n}</p>
                <h3 className="mt-2 font-extrabold text-ink-900">{s.title}</h3>
                <p className="mt-1.5 text-sm text-ink-500">{s.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Empat modul */}
        <section aria-labelledby="modul" className="py-10">
          <h2 id="modul" className="text-center text-2xl font-extrabold tracking-tight sm:text-3xl">
            Empat modul, satu tujuan
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-center text-ink-500">
            Semuanya saling terhubung: setiap keputusan kecil memperbarui kondisimu.
          </p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            {MODULES.map((m) => (
              <Link
                key={m.to}
                to={m.to}
                className={`group rounded-card border-2 p-6 transition-transform hover:-translate-y-0.5 ${m.color}`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-4xl" aria-hidden="true">{m.emoji}</span>
                  <h3 className="text-lg font-extrabold text-ink-900">{m.name}</h3>
                  <IconArrowRight
                    size={19}
                    className="ml-auto text-ink-400 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </div>
                <p className="mt-2 text-sm text-ink-600">{m.desc}</p>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA akhir */}
        <section className="py-14 text-center">
          <div className="mx-auto max-w-2xl rounded-bubble bg-ink-900 px-6 py-12 text-white">
            <Mascot mood="senang" size={96} className="mx-auto" />
            <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Siap kasih dirimu jeda?
            </h2>
            <p className="mx-auto mt-2 max-w-md text-white/70">
              Mulai dari satu barang. Kami percaya kamu bisa.
            </p>
            <div className="mt-6">
              <ButtonLink to={cta} variant="coral" size="lg">
                Coba sekarang <IconArrowRight size={19} />
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-cream-200 py-8 text-center text-sm text-ink-500">
        <p>
          PausePay · prototipe UI/UX · data simulasi & tersimpan lokal · bukan penasihat keuangan.
        </p>
      </footer>
    </div>
  );
}
