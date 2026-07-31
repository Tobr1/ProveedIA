"use client";

import { useRef, useState } from "react";
import { CalendarDays } from "lucide-react";

const quickDates = [
  { label: "7 dias", days: 7 },
  { label: "15 dias", days: 15 },
  { label: "30 dias", days: 30 },
];

function addDays(days: number) {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function formatDate(value: string) {
  if (!value) return "Sin fecha seleccionada";
  const [year, month, day] = value.split("-");
  return `${day}/${month}/${year}`;
}

export function DateField({ name = "dueDate" }: { name?: string }) {
  const [value, setValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-4 sm:flex-row sm:items-center">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <CalendarDays className="h-5 w-5 shrink-0 text-blue-600" />
          <div className="min-w-0">
            <p className="text-xs font-black uppercase tracking-wide text-muted">Fecha limite</p>
            <p className="truncate text-base font-black">{formatDate(value)}</p>
          </div>
        </div>
        <input
          ref={inputRef}
          name={name}
          type="date"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          className="sr-only"
          aria-label="Fecha limite"
        />
        <button
          type="button"
          onClick={() => inputRef.current?.showPicker?.() ?? inputRef.current?.click()}
          className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/20"
        >
          Elegir fecha
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {quickDates.map((date) => (
          <button
            key={date.label}
            type="button"
            onClick={() => setValue(addDays(date.days))}
            className="rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-black text-blue-700 ring-1 ring-[var(--line)]"
          >
            {date.label}
          </button>
        ))}
      </div>
    </div>
  );
}
