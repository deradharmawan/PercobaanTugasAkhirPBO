import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { AppData } from "@/core/constants/types";
import { sampleData } from "@/core/constants/sample";
import { loadJSON, saveJSON } from "@/core/utils/format";

const STORAGE_KEY = "pausepay-data-v1";

function emptyData(): AppData {
  return {
    version: 1,
    onboarded: false,
    profile: null,
    bills: [],
    coolingHistory: [],
    wishlist: [],
    expenses: [],
    points: 0,
    redeemed: 0,
    achievements: [],
    reduceMotion: false,
  };
}

interface Store {
  data: AppData;
  update: (patch: Partial<AppData>) => void;
  loadDataContoh: () => void;
  resetData: () => void;
  demo: boolean;
}

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => {
    const stored = loadJSON<AppData | null>(STORAGE_KEY, null);
    if (stored && stored.version === 1) return stored;
    return emptyData();
  });

  useEffect(() => {
    saveJSON(STORAGE_KEY, data);
  }, [data]);

  const value = useMemo<Store>(
    () => ({
      data,
      update: (patch) => setData((d) => ({ ...d, ...patch })),
      loadDataContoh: () => setData(sampleData()),
      resetData: () => setData(emptyData()),
      // Mode demo untuk presentasi: ?demo=1 mempersingkat timer.
      demo: new URLSearchParams(window.location.search).has("demo"),
    }),
    [data],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore harus dipakai di dalam StoreProvider");
  return ctx;
}
