import Link from "next/link";
import { Filter, Search, Sparkles } from "lucide-react";
import { AppShell, Card, ScoreRing, SearchHero } from "@/components/app-shell";
import { suppliers } from "@/lib/mock-data";

export default function BuscarPage() {
  return (
    <AppShell active="/buscar" title="Buscar proveedores" subtitle="Converti una necesidad de compra en una terna recomendada.">
      <SearchHero />

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">Resultados para notebooks</h2>
              <p className="mt-1 text-sm font-semibold text-muted">5 proveedores coinciden con rubro tecnologico, antecedentes y documentacion.</p>
            </div>
            <button className="hidden items-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-4 py-3 text-sm font-black text-[var(--foreground)] sm:flex"><Filter className="h-4 w-4" /> Filtros</button>
          </div>
          <div className="space-y-3">
            {suppliers.map((supplier) => {
              const Icon = supplier.icon;
              return (
                <article key={supplier.name} className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm md:grid-cols-[48px_1fr_110px] md:items-center">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-6 w-6" /></div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-black">{supplier.name}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-black ${supplier.status === "Observado" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{supplier.status}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-muted">{supplier.type} • {supplier.city} • CUIT {supplier.cuit}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-muted">
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1">{supplier.contracts}</span>
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1">Docs: {supplier.docs}</span>
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1">Rating {supplier.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:block md:text-center">
                    <ScoreRing score={supplier.score} color={supplier.score >= 88 ? "#22c55e" : supplier.score >= 84 ? "#2563eb" : "#f59e0b"} />
                    <Link href={`/proveedores/${supplier.slug}`} className="rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-blue-700 md:mt-2">Ver perfil</Link>
                  </div>
                </article>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-500" />
            <h2 className="text-xl font-black">Criterios de recomendacion</h2>
          </div>
          <div className="space-y-3">
            {["Rubro tecnologico", "Documentacion vigente", "Cumplimiento mayor a 85%", "Antecedentes sin alertas graves", "Historial de contrataciones municipales"].map((criterion) => (
              <div key={criterion} className="flex items-center gap-3 rounded-2xl bg-[var(--surface-soft)] p-3 text-sm font-bold text-[var(--foreground)] ring-1 ring-[var(--line)]">
                <Search className="h-4 w-4 text-blue-600" /> {criterion}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
            <p className="text-sm font-bold opacity-80">Siguiente paso</p>
            <h3 className="mt-1 text-2xl font-black">Generar terna</h3>
            <p className="mt-2 text-sm font-medium text-blue-50">El sistema seleccionara 3 proveedores y preparara una justificacion exportable.</p>
            <button className="mt-4 w-full rounded-2xl bg-[var(--surface)] px-4 py-3 text-sm font-black text-blue-700">Crear recomendacion</button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}



