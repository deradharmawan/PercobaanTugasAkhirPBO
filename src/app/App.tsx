import { useEffect } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "@/app/AppShell";
import { StoreProvider, useStore } from "@/app/store";
import OnboardingPage from "@/features/onboarding/OnboardingPage";
import LandingPage from "@/features/landing/LandingPage";
import SettingsPage from "@/features/settings/SettingsPage";
import VaultPage from "@/features/cooling_off/presentation/VaultPage";
import BuyPage from "@/features/cooling_off/presentation/BuyPage";
import DashboardPage from "@/features/dashboard/presentation/DashboardPage";
import PayLaterPage from "@/features/paylater_tracker/presentation/PayLaterPage";
import RewardsPage from "@/features/habit_reward/presentation/RewardsPage";

function MotionPreference() {
  const { data } = useStore();
  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", data.reduceMotion);
  }, [data.reduceMotion]);
  return null;
}

export default function App() {
  return (
    <StoreProvider>
      <MotionPreference />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route element={<AppShell />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/vault" element={<VaultPage />} />
          <Route path="/vault/buy" element={<BuyPage />} />
          <Route path="/paylater" element={<PayLaterPage />} />
          <Route path="/rewards" element={<RewardsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </StoreProvider>
  );
}
