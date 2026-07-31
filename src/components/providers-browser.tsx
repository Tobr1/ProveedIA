"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { Gauge, HardHat, MessageCircle, Package, Plus, Search, ShieldCheck, Star, type LucideIcon } from "lucide-react";
import { Card, ScoreRing } from "@/components/app-shell";
import { suppliers as mockSuppliers } from "@/lib/mock-data";
import { getWhatsappHref } from "@/lib/mock-data";
import type { SupplierListItem } from "@/lib/supabase/suppliers";

type BrowserSupplier = SupplierListItem & {
  icon?: LucideIcon;
  tag?: string;
  phone?: string;
};

function getSupplierIcon(supplier: BrowserSupplier) {
  if (supplier.icon) return supplier.icon;
  if (supplier.type === "Construccion") return HardHat;
  if (supplier.type === "Insumos de oficina") return Package;
  if (supplier.score >= 90) return ShieldCheck;
  return Gauge;
}

export function ProvidersBrowser({ initialSuppliers }: { initialSuppliers?: BrowserSupplier[] }) {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("rubro") ?? "";
  const [query, setQuery] = useState(initialCategory);
  const [status, setStatus] = useState("Todos");
  const suppliers = initialSuppliers?.length ? initialSuppliers : mockSuppliers;

  useEffect(() => {
    setQuery(initialCategory);
  }, [initialCategory]);

  const filteredSuppliers = useMemo(() => {
    const normalized = query.trim().toLowerCase();

    return suppliers.filter((supplier) => {
      const matchesQuery = !normalized || [supplier.name, supplier.cuit, supplier.type, supplier.city].some((value) => value.toLowerCase().includes(normalized));
      const matchesStatus = status === "Todos" || supplier.status === status;
      return matchesQuery && matchesStatus;
    });
  }, [query, status, suppliers]);

  return (
    <>
      <div className="mb-5 flex flex-col gap-3 rounded-[22px] bg-[var(--surface)] p-4 shadow-sm ring-1 ring-[var(--line)] md:flex-row md:items-center">
        <div className="flex flex-1 items-center gap-3 rounded-2xl bg-[var(--surface-soft)] px-4 py-3">
          <Search className="h-5 w-5 text-muted" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="min-w-0 flex-1 bg-transparent text-sm font-semibold outline-none"
            placeholder="Buscar por nombre, CUIT, rubro o zona"
          />
        </div>
        <select
          value={status}
          onChange={(event) => setStatus(event.target.value)}
          className="rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-3 text-sm font-black outline-none"
          aria-label="Filtrar por estado"
        >
          <option>Todos</option>
          <option>Activo</option>
          <option>Observado</option>
        </select>
        <Link href="/proveedores/nuevo" className="flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/20">
          <Plus className="h-5 w-5" /> Nuevo proveedor
        </Link>
      </div>

      <Card className="overflow-hidden">
        <div className="grid grid-cols-[1.4fr_.7fr_.7fr_.6fr_.6fr] gap-4 border-b border-[var(--line)] bg-[var(--surface-soft)] px-5 py-4 text-xs font-black uppercase tracking-wide text-muted max-lg:hidden">
          <span>Proveedor</span><span>Rubro</span><span>Estado</span><span>Rating</span><span>Score</span>
        </div>
        <div className="divide-y divide-[var(--line)]">
          {filteredSuppliers.map((supplier) => {
            const Icon = getSupplierIcon(supplier);
            return (
              <article key={supplier.name} className="grid gap-4 px-5 py-4 lg:grid-cols-[1.4fr_.7fr_.7fr_.6fr_.6fr] lg:items-center">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-6 w-6" /></div>
                  <div>
                    <h3 className="font-black">{supplier.name}</h3>
                    <p className="text-sm font-semibold text-muted">CUIT {supplier.cuit} - {supplier.city}</p>
                  </div>
                </div>
                <p className="text-sm font-bold text-[var(--foreground)]">{supplier.type}</p>
                <span className={`w-fit rounded-full px-3 py-1 text-xs font-black ${supplier.status === "Observado" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{supplier.status}</span>
                <p className="flex items-center gap-1 text-sm font-black"><Star className="h-4 w-4 fill-emerald-500 text-emerald-500" /> {supplier.rating}</p>
                <div className="flex flex-wrap items-center gap-3">
                  <ScoreRing score={supplier.score} color="#2563eb" />
                  {supplier.phone ? (
                    <a href={getWhatsappHref(supplier.phone, supplier.name)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-4 py-2 text-xs font-black text-emerald-700">
                      <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                    </a>
                  ) : null}
                  <Link href={`/proveedores/${supplier.slug}`} className="rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-blue-700">Abrir</Link>
                </div>
              </article>
            );
          })}
          {filteredSuppliers.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-xl font-black">No encontramos proveedores</p>
              <p className="mt-2 text-base font-semibold text-muted">Proba con otro nombre, CUIT, rubro o estado.</p>
            </div>
          ) : null}
        </div>
      </Card>
    </>
  );
}
