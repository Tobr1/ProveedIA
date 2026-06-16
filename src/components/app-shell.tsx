import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Bell,
  Building2,
  ChevronDown,
  Download,
  Gauge,
  HelpCircle,
  LogOut,

  Search,
  Sparkles,
  Star,
} from "lucide-react";
import { activities, navItems, recommended } from "@/lib/mock-data";
import { ThemeToggle } from "@/components/theme-toggle";
import { RobotBackground } from "@/components/robot-background";
import { MobileSidebar } from "@/components/mobile-sidebar";
import { RoutePrefetcher } from "@/components/route-prefetcher";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`app-card rounded-[20px] ${className}`}>{children}</section>;
}

export function MiniLine({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 112 42" className="h-10 w-24" aria-hidden="true">
      <path d="M3 35 C18 24 26 34 38 22 S58 16 70 26 90 32 108 10" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" className="chart-line" />
      <path d="M3 35 C18 24 26 34 38 22 S58 16 70 26 90 32 108 10 L108 42 L3 42 Z" fill={color} opacity="0.09" />
    </svg>
  );
}

export function ScoreRing({ score, color }: { score: number; color: string }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative grid h-24 w-24 place-items-center">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r={radius} fill="none" stroke="var(--line)" strokeWidth="7" />
        <circle cx="36" cy="36" r={radius} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <span className="text-2xl font-black text-[var(--foreground)]">{score}</span>
    </div>
  );
}

function Sidebar({ active }: { active: string }) {
  return (
    <aside className="hidden bg-[var(--sidebar)] text-white xl:flex xl:flex-col">
      <div className="flex h-full flex-col px-6 py-7">
        <Link href="/" className="mb-10 flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-[var(--surface)]/10 ring-1 ring-white/20">
            <Building2 className="h-7 w-7" />
          </div>
          <div>
            <p className="text-3xl font-black leading-none">Proveed<span className="text-sky-300">IA</span></p>
            <p className="text-sm text-slate-300">Proveedores</p>
          </div>
        </Link>

        <nav className="space-y-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === active;
            return (
              <Link key={item.label} href={item.href} className={`flex w-full items-center gap-4 rounded-2xl px-5 py-4 text-left text-base font-semibold transition ${isActive ? "bg-gradient-to-r from-blue-600 to-violet-600 shadow-[0_12px_30px_rgba(37,99,235,0.35)]" : "text-slate-300 hover:bg-[var(--surface)]/10 hover:text-white"}`}>
                <Icon className="h-[22px] w-[22px]" />
                <span className="flex-1">{item.label}</span>
                {item.badge ? <span className="rounded-full bg-[var(--surface)]/15 px-2 py-0.5 text-sm">{item.badge}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto rounded-3xl border border-white/10 bg-[var(--surface)]/5 p-6">
          <div className="mb-4 h-24 rounded-2xl border border-blue-400/10 bg-[linear-gradient(135deg,rgba(37,99,235,.22),rgba(15,23,42,.1))] p-6 text-blue-100">
            <Building2 className="h-10 w-10 opacity-50" />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative h-[54px] w-[54px] overflow-hidden rounded-full bg-slate-200">
              <Image src="/proveedia-logo.png" alt="Avatar de Agustin" fill className="object-cover object-left" sizes="44px" />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-[#061630] bg-emerald-400" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-base font-bold">Agustin</p>
              <p className="text-sm text-slate-300">Comprador</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-300" />
          </div>
        </div>

        <button className="mt-4 flex items-center gap-4 rounded-2xl px-3 py-3 text-base font-semibold text-slate-300 hover:bg-[var(--surface)]/10 hover:text-white">
          <LogOut className="h-[22px] w-[22px]" />
          Cerrar sesion
        </button>
      </div>
    </aside>
  );
}

function Header({ active, title, subtitle }: { active: string; title: string; subtitle: string }) {
  return (
    <header className="mb-7 flex items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <MobileSidebar active={active} />
        <div>
          <h1 className="text-3xl font-black tracking-[-0.03em] sm:text-3xl">{title}</h1>
          <p className="mt-1 text-base font-medium text-muted">{subtitle}</p>
        </div>
      </div>
      <div className="hidden items-center gap-6 md:flex">
        <ThemeToggle />
        <button className="relative grid h-[54px] w-[54px] place-items-center rounded-full bg-[var(--surface)] shadow-sm">
          <Bell className="h-[22px] w-[22px]" />
          <span className="absolute right-2 top-1 grid h-5 w-5 place-items-center rounded-full bg-rose-500 text-[11px] font-black text-white">3</span>
        </button>
        <button className="grid h-[54px] w-[54px] place-items-center rounded-full bg-[var(--surface)] shadow-sm"><HelpCircle className="h-[22px] w-[22px]" /></button>
        <div className="flex items-center gap-2 rounded-full bg-[var(--surface)] px-2 py-1 shadow-sm">
          <div className="relative h-9 w-9 overflow-hidden rounded-full">
            <Image src="/proveedia-logo.png" alt="Perfil" fill className="object-cover object-left" sizes="36px" />
          </div>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}

function RightPanel() {
  return (
    <aside className="space-y-6 px-5 pb-6 xl:px-6 xl:py-5">
      <Card className="p-7">
        <div className="mb-4 flex items-start justify-between gap-6">
          <div>
            <h2 className="text-3xl font-black">Recomendados para tu busqueda</h2>
            <p className="mt-1 text-base font-semibold text-muted">Compra 20 notebooks</p>
          </div>
          <Sparkles className="h-6 w-6 text-violet-500" />
        </div>
        <div className="space-y-3">
          {recommended.slice(0, 2).map((supplier) => (
            <article key={supplier.name} className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="grid h-9 w-9 place-items-center rounded-full text-base font-black text-white" style={{ background: supplier.color }}>{supplier.rank}</div>
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue-700 to-sky-400 text-white"><Gauge className="h-6 w-6" /></div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-lg font-black">{supplier.name}</h3>
                  <p className="text-sm font-semibold text-muted">{supplier.area} • {supplier.city}</p>
                  <p className="mt-1 flex items-center gap-1 text-sm font-black text-emerald-600"><Star className="h-3.5 w-3.5 fill-emerald-500" /> {supplier.rating} <span className="text-muted">{supplier.label} ({supplier.score}/100)</span></p>
                </div>
                <div className="text-center">
                  <ScoreRing score={supplier.score} color={supplier.color} />
                  <p className="text-[11px] font-bold leading-tight text-muted">Indice de<br />confianza</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {supplier.details.map((detail) => <span key={detail} className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-sm font-bold text-muted">{detail}</span>)}
              </div>
              <Link href={`/proveedores/${supplier.slug}`} className="mt-3 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">Ver perfil</Link>
            </article>
          ))}
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-4 text-base font-black text-white shadow-lg shadow-blue-600/25">
          <Download className="h-[22px] w-[22px]" /> Generar terna en PDF
        </button>
      </Card>

      <Card className="p-7">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-3xl font-black">Actividad reciente</h2>
          <button className="text-base font-bold text-blue-600">Ver todas</button>
        </div>
        <div className="space-y-4">
          {activities.slice(0, 3).map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.text} className="flex items-center gap-4">
                <div className={`grid h-[54px] w-[54px] place-items-center rounded-2xl ${activity.color}`}><Icon className="h-[22px] w-[22px]" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-base font-bold">{activity.text}</p>
                  <p className="text-sm font-semibold text-muted">{activity.time}</p>
                </div>
                {activity.meta ? <span className="text-base font-black text-amber-500">★ {activity.meta}</span> : null}
              </div>
            );
          })}
        </div>
      </Card>
    </aside>
  );
}

export function SearchHero() {
  return (
    <section className="animate-rise overflow-hidden rounded-[24px] bg-[radial-gradient(circle_at_20%_10%,rgba(34,211,238,.42),transparent_24%),radial-gradient(circle_at_84%_30%,rgba(236,72,153,.38),transparent_32%),linear-gradient(135deg,#074edb_0%,#2227d7_48%,#7316df_100%)] p-7 text-white shadow-[0_26px_70px_rgba(49,75,255,0.35)] sm:p-10">
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        <h2 className="text-3xl font-black tracking-[-0.04em] sm:text-4xl">Que necesitas comprar o contratar?</h2>
        <div className="mx-auto mt-5 flex max-w-4xl items-center rounded-full bg-[var(--surface)] p-2 shadow-xl">
          <input aria-label="Buscar proveedores" className="min-w-0 flex-1 bg-transparent px-4 text-base font-medium text-[var(--foreground)] outline-none sm:text-lg" placeholder="Ej: Computadoras, servicio de limpieza, insumos de oficina..." />
          <button className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-white shadow-lg shadow-blue-600/30">
            <Search className="h-6 w-6" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function AppShell({ active, title, subtitle, children, compact = false }: { active: string; title: string; subtitle: string; children: ReactNode; compact?: boolean }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <RobotBackground />
      <RoutePrefetcher />
      <div className={`relative z-10 grid min-h-screen grid-cols-1 ${compact ? "xl:grid-cols-[260px_minmax(0,1fr)]" : "xl:grid-cols-[260px_minmax(0,1fr)_430px]"}`}>
        <Sidebar active={active} />
        <section className="min-w-0 px-5 py-6 sm:px-8 lg:px-10">
          <Header active={active} title={title} subtitle={subtitle} />
          {children}
        </section>
        {!compact ? <RightPanel /> : null}
      </div>
    </main>
  );
}










