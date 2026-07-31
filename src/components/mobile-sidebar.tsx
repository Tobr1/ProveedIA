"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LogOut, Menu, X } from "lucide-react";
import { navItems } from "@/lib/mock-data";

type MobileSidebarProps = {
  active: string;
};

export function MobileSidebar({ active }: MobileSidebarProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_4px_12px_rgba(15,39,71,0.05)] xl:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className={`fixed inset-0 z-50 xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-slate-950/50 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside className={`absolute left-0 top-0 flex h-full w-[min(88vw,340px)] flex-col bg-[var(--sidebar)] px-5 py-6 text-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link href="/" onClick={() => setOpen(false)} className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/[0.05] p-3">
              <div className="flex items-center gap-3">
                <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-white/20">
                  <Image src="/logoMuni-sm.png" alt="Logo Municipalidad" fill className="object-contain p-2" sizes="48px" priority />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--municipal-gold)]">Municipalidad</p>
                  <p className="text-xl font-bold leading-none">Proveed<span className="text-[var(--municipal-sky)]">IA</span></p>
                </div>
              </div>
              <p className="mt-3 rounded-lg bg-white/[0.06] px-3 py-2 text-xs font-medium leading-snug text-blue-100">
                Dirección de Inteligencia Artificial
              </p>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.06] text-white"
              aria-label="Cerrar menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-2 overflow-y-auto pr-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === active;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${isActive ? "bg-white/[0.11] text-white shadow-[inset_3px_0_0_#32aeea] ring-1 ring-white/10" : "text-blue-100/75 hover:bg-white/[0.07] hover:text-white"}`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge ? <span className="rounded-full bg-white/15 px-2 py-0.5 text-sm">{item.badge}</span> : null}
                </Link>
              );
            })}
          </nav>

          <button className="mt-auto flex items-center gap-4 rounded-xl px-3 py-3 text-sm font-medium text-blue-100/65 hover:bg-white/[0.07] hover:text-white">
            <LogOut className="h-5 w-5" />
            Cerrar sesion
          </button>
        </aside>
      </div>
    </>
  );
}
