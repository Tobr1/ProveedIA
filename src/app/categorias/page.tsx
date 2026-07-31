import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { categories as mockCategories } from "@/lib/mock-data";
import { listCategories } from "@/lib/supabase/catalog";

export default async function CategoriasPage() {
  const realCategories = await listCategories();
  const categories = realCategories.length
    ? realCategories.map((category, index) => ({
        label: category.name,
        total: `${category.supplierCount} proveedores`,
        icon: mockCategories.find((item) => item.label === category.name)?.icon ?? "📁",
        bg: mockCategories.find((item) => item.label === category.name)?.bg ?? "bg-blue-100",
        risk: mockCategories.find((item) => item.label === category.name)?.risk ?? "A revisar",
        growth: mockCategories.find((item) => item.label === category.name)?.growth ?? `${index + 1}%`,
      }))
    : mockCategories;

  return (
    <AppShell active="/categorias" title="Categorias" subtitle="Ordena proveedores por rubros, riesgo y volumen de contrataciones." compact>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {categories.map((category) => {
          const href = `/proveedores?rubro=${encodeURIComponent(category.label)}`;

          return (
            <Card key={category.label} className="p-5 transition hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,35,80,0.12)]">
              <div className="mb-5 flex items-start justify-between gap-3">
                <div className={`grid h-14 w-14 place-items-center rounded-2xl ${category.bg} text-2xl`}>{category.icon}</div>
                <Link href={href} className="grid h-10 w-10 place-items-center rounded-full bg-[var(--surface-soft)] text-muted" aria-label={`Ver proveedores de ${category.label}`}>
                  <ArrowUpRight className="h-5 w-5" />
                </Link>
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
              <Link href={href} className="mt-4 flex items-center gap-2 rounded-2xl bg-blue-50 px-3 py-2 text-sm font-black text-blue-700">
                <ShieldCheck className="h-4 w-4" /> Ver proveedores del rubro
              </Link>
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
