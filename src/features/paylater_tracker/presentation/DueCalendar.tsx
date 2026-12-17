import { useState } from "react";
import type { PayLaterBill } from "@/core/constants/types";
import {
  buildCalendar,
  DAY_HEADERS,
  MONTH_NAMES,
  reminderLevel,
  shortAmount,
} from "@/features/paylater_tracker/domain/calendar";
import { todayISO } from "@/core/utils/format";

export function DueCalendar({ bills }: { bills: PayLaterBill[] }) {
  const now = new Date();
  const [year, setYear] = useState(now.getFullYear());
  const [month, setMonth] = useState(now.getMonth());

  const cells = buildCalendar(year, month);
  const byDate = new Map<string, PayLaterBill[]>();
  for (const b of bills) {
    if (b.paid) continue;
    const list = byDate.get(b.dueDate) ?? [];
    list.push(b);
    byDate.set(b.dueDate, list);
  }
  const today = todayISO();

  function shift(delta: number) {
    const d = new Date(year, month + delta, 1);
    setYear(d.getFullYear());
    setMonth(d.getMonth());
  }

  return (
    <div className="p-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => shift(-1)}
          aria-label="Bulan sebelumnya"
          className="rounded-lg px-2.5 py-1 text-sm font-bold text-ink-700 hover:bg-cream-100"
        >
          ‹
        </button>
        <p className="text-sm font-extrabold text-ink-900">
          {MONTH_NAMES[month]} {year}
        </p>
        <button
          onClick={() => shift(1)}
          aria-label="Bulan berikutnya"
          className="rounded-lg px-2.5 py-1 text-sm font-bold text-ink-700 hover:bg-cream-100"
        >
          ›
        </button>
      </div>

      <div className="mt-3 grid grid-cols-7 gap-1 text-center">
        {DAY_HEADERS.map((d) => (
          <span key={d} className="py-1 text-[0.68rem] font-bold text-ink-500">
            {d}
          </span>
        ))}
        {cells.map((c) => {
          const items = byDate.get(c.iso) ?? [];
          const lv = items.length > 0 ? reminderLevel(c.iso) : null;
          const isToday = c.iso === today;
          return (
            <div
              key={c.iso}
              className={`flex min-h-14 flex-col items-center rounded-lg border py-1 text-xs ${
                c.inMonth ? "bg-white" : "bg-cream-50 opacity-50"
              } ${isToday ? "border-teal-500" : "border-cream-200"}`}
            >
              <span
                className={`font-bold ${
                  isToday ? "text-teal-700" : "text-ink-700"
                }`}
              >
                {c.day}
              </span>
              {items.slice(0, 2).map((b) => (
                <span
                  key={b.id}
                  title={`${b.platform}: ${shortAmount(b.amount)}`}
                  className={`tnum mt-0.5 w-full truncate rounded px-0.5 text-center text-[0.6rem] font-bold ${
                    lv === "overdue" || lv === "h1"
                      ? "bg-coral-100 text-coral-700"
                      : lv === "h3"
                        ? "bg-[#fff3dd] text-honey-700"
                        : "bg-grape-100 text-grape-700"
                  }`}
                >
                  {b.platform}
                </span>
              ))}
              {items.length > 2 && (
                <span className="text-[0.6rem] font-bold text-ink-500">+{items.length - 2}</span>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 space-y-1 border-t border-cream-200 pt-3 text-[0.7rem] text-ink-500">
        <p className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded bg-grape-100" /> Jatuh tempo
        </p>
        <p className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded bg-[#fff3dd]" /> H-3 ke bawah
        </p>
        <p className="flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rounded bg-coral-100" /> Lewat tempo / H-1
        </p>
      </div>
    </div>
  );
}
