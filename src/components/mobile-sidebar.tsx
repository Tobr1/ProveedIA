"use client";

import Link from "next/link";
import { useState } from "react";
import { Building2, LogOut, Menu, X } from "lucide-react";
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
        className="grid h-[54px] w-[54px] place-items-center rounded-2xl bg-[var(--surface)] shadow-sm ring-1 ring-[var(--line)] xl:hidden"
        aria-label="Abrir menu"
      >
        <Menu className="h-[22px] w-[22px]" />
      </button>

      <div className={`fixed inset-0 z-50 xl:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-slate-950/50 backdrop-blur-sm transition-opacity ${open ? "opacity-100" : "opacity-0"}`}
          onClick={() => setOpen(false)}
        />
        <aside className={`absolute left-0 top-0 flex h-full w-[min(88vw,360px)] flex-col bg-[var(--sidebar)] px-6 py-7 text-white shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="mb-8 flex items-center justify-between gap-4">
            <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 ring-1 ring-white/20">
                <Building2 className="h-7 w-7" />
              </div>
              <div>
                <p className="text-2xl font-black leading-none">Proveed<span className="text-sky-300">IA</span></p>
                <p className="text-sm text-slate-300">Proveedores</p>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="grid h-11 w-11 place-items-center rounded-2xl bg-white/10 text-white"
              aria-label="Cerrar menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="space-y-3 overflow-y-auto pr-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === active;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold transition ${isActive ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-[0_12px_30px_rgba(37,99,235,0.35)]" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}
                >
                  <Icon className="h-[22px] w-[22px]" />
                  <span className="flex-1">{item.label}</span>
                  {item.badge ? <span className="rounded-full bg-white/15 px-2 py-0.5 text-sm">{item.badge}</span> : null}
                </Link>
              );
            })}
          </nav>

          <button className="mt-auto flex items-center gap-4 rounded-2xl px-3 py-3 text-base font-semibold text-slate-300 hover:bg-white/10 hover:text-white">
            <LogOut className="h-[22px] w-[22px]" />
            Cerrar sesion
          </button>
        </aside>
      </div>
    </>
  );
}
