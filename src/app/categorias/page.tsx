import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { categories } from "@/lib/mock-data";

export default function CategoriasPage() {
  return (
    <AppShell active="/categorias" title="Categorias" subtitle="Ordena proveedores por rubros, riesgo y volumen de contrataciones." compact>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => (
          <Card key={category.label} className="p-5 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,35,80,0.12)]">
            <div className="mb-5 flex items-start justify-between gap-3">
              <div className={`grid h-14 w-14 place-items-center rounded-2xl ${category.bg} text-2xl`}>{category.icon}</div>
              <button className="grid h-10 w-10 place-items-center rounded-full bg-[var(--surface-soft)] text-muted"><ArrowUpRight className="h-5 w-5" /></button>
            </div>
            <h2 className="text-xl font-black">{category.label}</h2>
            <p className="mt-1 text-sm font-semibold text-muted">{category.total}</p>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[var(--surface-soft)] p-3">
                <p className="text-xs font-bold text-muted">Riesgo</p>
                <p className="mt-1 text-sm font-black">{category.risk}</p>
              </div>
              <div className="rounded-2xl bg-[var(--surface-soft)] p-3">
                <p className="text-xs font-bold text-muted">Crecimiento</p>
                <p className="mt-1 text-sm font-black text-emerald-600">{category.growth}</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-2xl bg-blue-50 px-3 py-2 text-sm font-black text-blue-700">
              <ShieldCheck className="h-4 w-4" /> Ver proveedores del rubro
            </div>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}

