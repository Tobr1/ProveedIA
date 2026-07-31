import Link from "next/link";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ChevronRight,
  FileText,
  Grid2X2,
  HardHat,
  Laptop,
  Package,
  Search,
  Sparkles,
  SprayCan,
  Star,
  Users,
} from "lucide-react";
import { AppShell, Card, MiniLine, SearchHero } from "@/components/app-shell";
import { categories, quickCategories, stats, suppliers, usageInsights } from "@/lib/mock-data";

const actions = [
  { title: "Generar una terna", text: "Empeza desde una necesidad de compra y obtene 3 proveedores justificados.", icon: Sparkles, href: "/buscar" },
  { title: "Revisar documentacion", text: "23 proveedores tienen vencimientos proximos para validar.", icon: FileText, href: "/proveedores" },
  { title: "Calificar proveedor", text: "Carga una evaluacion despues de una contratacion finalizada.", icon: CheckCircle2, href: "/proveedores" },
];

const categoryIcons = {
  Tecnologicos: Laptop,
  Insumos: Package,
  "Insumos de oficina": Package,
  Construccion: HardHat,
  Limpieza: SprayCan,
  Servicios: BriefcaseBusiness,
};

function getCategoryIcon(label: string) {
  return categoryIcons[label as keyof typeof categoryIcons] ?? Package;
}

export default function Home() {
  return (
    <AppShell active="/" title="Hola, Agustin" subtitle="Un resumen claro para decidir proveedores sin ver todo de golpe.">
      <SearchHero />

      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {quickCategories.map((category) => {
          const Icon = getCategoryIcon(category.label);

          return (
            <button key={category.label} className="interactive-card flex min-h-14 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2 py-2.5 text-left text-xs font-semibold text-[var(--foreground)]">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-blue-50 text-[var(--municipal-blue)] dark:bg-blue-500/10">
                <Icon className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap">{category.label}</span>
            </button>
          );
        })}
        <Link href="/categorias" className="interactive-card flex min-h-14 items-center justify-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2 py-2.5 text-xs font-semibold text-[var(--municipal-blue)]">
          <Grid2X2 className="h-4 w-4" /> Ver todas
        </Link>
      </div>

      <section className="mt-5 grid gap-4 lg:grid-cols-3">
        {stats.slice(0, 3).map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.label} className="animate-rise p-5">
              <div className="flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <div className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${stat.bg} ${stat.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-muted">{stat.label}</p>
                    <p className="mt-0.5 text-3xl font-bold tracking-[-0.04em]">{stat.value}</p>
                    <p className="mt-0.5 text-xs font-medium text-emerald-600">{stat.note}</p>
                  </div>
                </div>
                <MiniLine color={stat.line} />
              </div>
            </Card>
          );
        })}
      </section>

      <div className="mt-5 grid gap-4 2xl:grid-cols-[1fr_.8fr]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold tracking-[-0.02em]">Acciones sugeridas</h3>
              <p className="mt-1 text-sm font-normal text-muted">Lo importante para continuar hoy.</p>
            </div>
            <Sparkles className="h-5 w-5 text-[var(--municipal-blue)]" />
          </div>
          <div className="grid gap-3 md:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <Link key={action.title} href={action.href} className="interactive-card rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-4">
                  <div className="mb-3 grid h-9 w-9 place-items-center rounded-lg border border-blue-100 bg-blue-50 text-[var(--municipal-blue)] dark:border-blue-400/10 dark:bg-blue-500/10">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h4 className="text-sm font-semibold">{action.title}</h4>
                  <p className="mt-1.5 text-xs font-normal leading-5 text-muted">{action.text}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[var(--municipal-blue)]">Abrir <ArrowRight className="h-3.5 w-3.5" /></span>
                </Link>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold tracking-[-0.02em]">Proveedores destacados</h3>
            <Link href="/proveedores" className="text-sm font-semibold text-[var(--municipal-blue)]">Ver todos</Link>
          </div>
          <div className="space-y-3">
            {suppliers.slice(0, 3).map((supplier) => {
              const Icon = supplier.icon;

              return (
                <Link href={`/proveedores/${supplier.slug}`} key={supplier.name} className="interactive-card flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-[var(--municipal-blue)] dark:bg-blue-500/10"><Icon className="h-4 w-4" /></div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">{supplier.name}</p>
                    <p className="text-xs font-normal text-muted">{supplier.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold"><Star className="h-3.5 w-3.5 fill-emerald-500 text-emerald-500" />{supplier.rating}</div>
                  <ChevronRight className="h-4 w-4 text-muted" />
                </Link>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="mt-5 grid gap-4 2xl:grid-cols-[.85fr_1.15fr]">
        <Card className="p-5">
          <h3 className="mb-4 text-xl font-bold tracking-[-0.02em]">Categorias principales</h3>
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            {categories.slice(0, 4).map((category) => {
              const Icon = getCategoryIcon(category.label);

              return (
                <Link href="/categorias" key={category.label} className="interactive-card flex items-center gap-3 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3">
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-[var(--municipal-blue)] dark:bg-blue-500/10"><Icon className="h-4 w-4" /></div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{category.label}</p>
                    <p className="text-xs font-normal text-muted">{category.total}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-xl font-bold tracking-[-0.02em]">Lectura rápida del mes</h3>
            <Users className="h-5 w-5 text-[var(--municipal-blue)]" />
          </div>
          <div className="grid gap-4 lg:grid-cols-[1fr_150px] xl:grid-cols-1 2xl:grid-cols-[1fr_150px] 2xl:items-center">
            <div className="space-y-4">
              <p className="text-sm font-normal text-muted">Lectura operativa para detectar qué se usa, qué se pide y qué se busca con más frecuencia.</p>
              <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
                {usageInsights.map((insight) => (
                  <div key={insight.label} className="rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] p-3">
                    <p className="text-[10px] font-semibold uppercase tracking-wide text-muted">{insight.label}</p>
                    <p className="mt-1.5 truncate text-sm font-semibold">{insight.value}</p>
                    <p className="mt-1 text-xs font-normal text-muted">{insight.note}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid h-32 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 text-[var(--foreground)]">
              <Search className="h-7 w-7 text-[var(--municipal-blue)]" />
              <p className="text-center text-sm font-semibold">Buscar, comparar y justificar</p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
