import { useEffect } from "react";
import { NavLink, Outlet, Navigate } from "react-router-dom";
import { useStore } from "@/app/store";
import { Mascot, moodFromStatus } from "@/core/components/Mascot";
import { healthStatus } from "@/features/dashboard/domain/finance";
import {
  IconHome,
  IconVault,
  IconCard,
  IconGift,
  IconSettings,
} from "@/core/components/icons";
import type { ComponentType, SVGProps } from "react";

interface NavItem {
  to: string;
  label: string;
  icon: ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;
  /** Warna aksen modul. */
  accent: string;
}

const NAV: NavItem[] = [
  { to: "/dashboard", label: "Dashboard", icon: IconHome, accent: "text-teal-600" },
  { to: "/vault", label: "Vault", icon: IconVault, accent: "text-coral-500" },
  { to: "/paylater", label: "PayLater", icon: IconCard, accent: "text-grape-600" },
  { to: "/rewards", label: "Reward", icon: IconGift, accent: "text-honey-600" },
  { to: "/settings", label: "Pengaturan", icon: IconSettings, accent: "text-ink-500" },
];

const ACTIVE_BG: Record<string, string> = {
  "/dashboard": "bg-teal-50 border-teal-300",
  "/vault": "bg-coral-50 border-coral-300",
  "/paylater": "bg-grape-50 border-grape-300",
  "/rewards": "bg-honey-50 border-honey-300",
  "/settings": "bg-cream-100 border-ink-300",
};

function AppShell() {
  const { data } = useStore();

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", data.reduceMotion);
  }, [data.reduceMotion]);

  // Belum onboarding? Bawa ke /onboarding dulu.
  if (!data.onboarded) return <Navigate to="/onboarding" replace />;

  const status = healthStatus(data);
  const mascotLine =
    status === "aman"
      ? "Dompetmu aman terkendali. Mantap!"
      : status === "waspada"
        ? "Hmm, hati-hati ya, lagi menipis."
        : "Kita perlu benahi dulu, pelan-pelan.";

  return (
    <div>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:shadow-pop"
      >
        Lewati ke konten utama
      </a>

      <div className="mx-auto flex min-h-dvh w-full max-w-[1500px]">
        {/* Sidebar desktop */}
        <aside className="sticky top-0 hidden h-dvh w-60 shrink-0 flex-col border-r border-cream-200 bg-cream-50 px-4 py-6 md:flex">
          <div className="flex items-center gap-2.5 px-2">
            <Mascot mood={moodFromStatus(status)} size={40} fur="#E8A26D" />
            <div>
              <p className="text-lg leading-tight font-extrabold tracking-tight">PausePay</p>
              <p className="text-[0.7rem] text-ink-500">jeda sebelum bayar</p>
            </div>
          </div>

          <nav aria-label="Navigasi utama" className="mt-8 flex flex-col gap-1.5">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 text-sm font-bold transition-colors ${
                    isActive
                      ? `${ACTIVE_BG[item.to]} ${item.accent}`
                      : "border-transparent text-ink-700 hover:bg-white hover:shadow-soft"
                  }`
                }
              >
                <item.icon size={20} />
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto rounded-bubble bg-white p-3.5 shadow-soft">
            <div className="flex items-start gap-2.5">
              <Mascot mood={moodFromStatus(status)} size={44} />
              <p className="text-xs leading-snug text-ink-700">{mascotLine}</p>
            </div>
          </div>
        </aside>

        {/* Konten */}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex items-center justify-between border-b border-cream-200 bg-cream-50/90 px-4 py-3 backdrop-blur md:px-8 md:py-4 md:hidden">
            <div className="flex items-center gap-2">
              <Mascot mood={moodFromStatus(status)} size={34} fur="#E8A26D" />
              <p className="text-lg font-extrabold tracking-tight">PausePay</p>
            </div>
            <p className="tnum text-sm font-bold text-teal-700">{data.points} poin</p>
          </header>

          <main
            id="konten-utama"
            className="flex-1 px-4 pt-5 pb-28 md:px-8 md:pt-8 md:pb-10"
          >
            <Outlet />
          </main>
        </div>
      </div>

      {/* Bottom navigation mobile */}
      <nav
        aria-label="Navigasi utama"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 py-2.5 text-[0.68rem] font-bold ${
                  isActive ? item.accent : "text-ink-500"
                }`
              }
            >
              <item.icon size={21} />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  );
}

export { AppShell };
