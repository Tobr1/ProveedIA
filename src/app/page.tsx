import Link from "next/link";
import { ArrowRight, CheckCircle2, ChevronRight, FileText, Search, Sparkles, Star, Users } from "lucide-react";
import { AppShell, Card, MiniLine, SearchHero } from "@/components/app-shell";
import { categories, quickCategories, stats, suppliers } from "@/lib/mock-data";

const actions = [
  { title: "Generar una terna", text: "Empeza desde una necesidad de compra y obtene 3 proveedores justificados.", icon: Sparkles, href: "/buscar" },
  { title: "Revisar documentacion", text: "23 proveedores tienen vencimientos proximos para validar.", icon: FileText, href: "/proveedores" },
  { title: "Calificar proveedor", text: "Carga una evaluacion despues de una contratacion finalizada.", icon: CheckCircle2, href: "/proveedores" },
];

export default function Home() {
  return (
    <AppShell active="/" title="Hola, Agustin" subtitle="Un resumen claro para decidir proveedores sin ver todo de golpe.">
      <SearchHero />

      <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3 xl:grid-cols-6">
        {quickCategories.map((category) => (
          <button key={category.label} className="interactive-card rounded-2xl bg-[var(--surface)] px-5 py-4 text-base font-black text-[var(--foreground)] shadow-sm ring-1 ring-[var(--line)]">
            <span className="mr-2 text-2xl">{category.icon}</span>{category.label}
          </button>
        ))}
        <Link href="/categorias" className="interactive-card rounded-2xl bg-[var(--surface)] px-5 py-4 text-center text-base font-black text-blue-600 shadow-sm ring-1 ring-[var(--line)]">▦ Ver todas</Link>
      </div>

      <section className="mt-7 grid gap-6 lg:grid-cols-3">
        {stats.slice(0, 3).map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.label} className="animate-rise p-7">
              <div className="flex items-center justify-between gap-6">
                <div className="flex items-center gap-6">
                  <div className={`grid h-[72px] w-[72px] place-items-center rounded-2xl ${stat.bg} ${stat.color}`}><Icon className="h-8 w-8" /></div>
                  <div>
                    <p className="text-base font-bold text-muted">{stat.label}</p>
                    <p className="mt-1 text-4xl font-black tracking-[-0.04em]">{stat.value}</p>
                    <p className="mt-1 text-sm font-semibold text-emerald-600">{stat.note}</p>
                  </div>
                </div>
                <MiniLine color={stat.line} />
              </div>
            </Card>
          );
        })}
      </section>

      <div className="mt-7 grid gap-6 2xl:grid-cols-[1fr_.8fr]">
        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-black">Acciones sugeridas</h3>
              <p className="mt-1 text-base font-semibold text-muted">Lo importante para continuar hoy.</p>
            </div>
            <Sparkles className="h-6 w-6 text-violet-500" />
          </div>
          <div className="grid gap-4 lg:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
            {actions.map((action) => {
              const Icon = action.icon;
              return (
                <Link key={action.title} href={action.href} className="interactive-card rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] p-5">
                  <div className="mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-5 w-5" /></div>
                  <h4 className="font-black">{action.title}</h4>
                  <p className="mt-2 text-sm font-medium text-muted">{action.text}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-black text-blue-600">Abrir <ArrowRight className="h-4 w-4" /></span>
                </Link>
              );
            })}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-2xl font-black">Proveedores destacados</h3>
            <Link href="/proveedores" className="text-base font-bold text-blue-600">Ver todos</Link>
          </div>
          <div className="space-y-4">
            {suppliers.slice(0, 3).map((supplier) => {
              const Icon = supplier.icon;
              return (
                <Link href={`/proveedores/${supplier.slug}`} key={supplier.name} className="interactive-card flex items-center gap-4 rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-5 w-5" /></div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-base font-black">{supplier.name}</p>
                    <p className="text-sm font-medium text-muted">{supplier.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-base font-black"><Star className="h-4 w-4 fill-emerald-500 text-emerald-500" />{supplier.rating}</div>
                  <ChevronRight className="h-5 w-5 text-muted" />
                </Link>
              );
            })}
          </div>
        </Card>
      </div>

      <div className="mt-7 grid gap-6 2xl:grid-cols-[.85fr_1.15fr]">
        <Card className="p-6">
          <h3 className="mb-4 text-2xl font-black">Categorias principales</h3>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-1 2xl:grid-cols-2">
            {categories.slice(0, 4).map((category) => (
              <Link href="/categorias" key={category.label} className="interactive-card flex items-center gap-4 rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                <div className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${category.bg} text-2xl`}>{category.icon}</div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-black">{category.label}</p>
                  <p className="text-sm font-medium text-muted">{category.total}</p>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-2xl font-black">Lectura rapida del mes</h3>
            <Users className="h-6 w-6 text-blue-600" />
          </div>
          <div className="grid gap-5 lg:grid-cols-[1fr_170px] xl:grid-cols-1 2xl:grid-cols-[1fr_170px] 2xl:items-center">
            <div className="space-y-4">
              <p className="text-base font-semibold text-muted">El sistema esta priorizando proveedores activos con documentacion vigente y buen cumplimiento historico.</p>
              <div className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1 2xl:grid-cols-3">
                <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-3xl font-black">78</p><p className="text-sm font-bold text-muted">Score promedio</p></div>
                <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-3xl font-black">23</p><p className="text-sm font-bold text-muted">Docs por vencer</p></div>
                <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-3xl font-black">3</p><p className="text-sm font-bold text-muted">Solicitudes abiertas</p></div>
              </div>
            </div>
            <div className="grid h-36 place-items-center rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 text-white">
              <Search className="h-14 w-14" />
              <p className="text-center text-base font-black">Buscar, comparar y justificar</p>
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}









