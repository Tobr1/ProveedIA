import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  Bell,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  HelpCircle,
  LogOut,
  Sparkles,
  Star,
} from "lucide-react";
import { activities, navItems, recommended } from "@/lib/mock-data";
import { ThemeToggle } from "@/components/theme-toggle";
import { RobotBackground } from "@/components/robot-background";
import { MobileSidebar } from "@/components/mobile-sidebar";
import { RoutePrefetcher } from "@/components/route-prefetcher";
import { SearchHeroForm } from "@/components/search-hero-form";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`app-card rounded-2xl ${className}`}>{children}</section>;
}

export function MiniLine({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 112 42" className="h-8 w-20" aria-hidden="true">
      <path d="M3 35 C18 24 26 34 38 22 S58 16 70 26 90 32 108 10" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" className="chart-line" />
      <path d="M3 35 C18 24 26 34 38 22 S58 16 70 26 90 32 108 10 L108 42 L3 42 Z" fill={color} opacity="0.09" />
    </svg>
  );
}

export function ScoreRing({ score, color }: { score: number; color: string }) {
  const radius = 25;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative grid h-14 w-14 place-items-center">
      <svg className="absolute inset-0 -rotate-90" viewBox="0 0 72 72" aria-hidden="true">
        <circle cx="36" cy="36" r={radius} fill="none" stroke="var(--line)" strokeWidth="5" />
        <circle cx="36" cy="36" r={radius} fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} />
      </svg>
      <span className="text-base font-bold text-[var(--foreground)]">{score}</span>
    </div>
  );
}

function Sidebar({ active }: { active: string }) {
  return (
    <aside className="app-sidebar hidden bg-[var(--sidebar)] text-white xl:flex xl:flex-col">
      <div className="sidebar-inner flex h-full flex-col px-4 py-5">
        <Link href="/" aria-label="Ir al dashboard" className="sidebar-brand mb-7 rounded-2xl border border-white/10 bg-white/[0.055] p-3">
          <div className="sidebar-brand-row flex items-center gap-3">
            <div className="sidebar-brand-mark relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white p-1.5 ring-1 ring-white/20">
              <Image src="/logoMuni-sm.png" alt="Logo Municipalidad" fill className="object-contain p-2" sizes="56px" priority />
            </div>
            <div className="sidebar-brand-copy min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--municipal-gold)]">Municipalidad</p>
              <p className="text-xl font-bold leading-none">Proveed<span className="text-[var(--municipal-sky)]">IA</span></p>
            </div>
          </div>
          <p className="sidebar-brand-subtitle mt-2 rounded-lg border border-white/[0.06] bg-white/[0.06] px-2.5 py-1.5 text-[11px] font-medium leading-snug text-blue-100">Dirección de Inteligencia Artificial</p>
        </Link>

        <nav className="sidebar-nav space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.href === active;
            return (
              <Link key={item.label} href={item.href} aria-label={item.label} title={item.label} className={`sidebar-nav-link flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-medium transition ${isActive ? "bg-white/[0.11] text-white shadow-[inset_3px_0_0_#32aeea] ring-1 ring-white/10" : "text-blue-100/75 hover:bg-white/[0.07] hover:text-white"}`}>
                <Icon className="sidebar-nav-icon h-5 w-5 shrink-0" />
                <span className="sidebar-nav-label flex-1">{item.label}</span>
                {item.badge ? <span className="sidebar-nav-badge rounded-full bg-[var(--surface)]/15 px-2 py-0.5 text-sm">{item.badge}</span> : null}
              </Link>
            );
          })}
        </nav>

        <div className="sidebar-footer-card mt-auto rounded-xl border border-white/10 bg-white/[0.05] p-3">
          <div className="flex items-center gap-4">
            <div className="relative h-9 w-9 overflow-hidden rounded-lg bg-white">
              <Image src="/logoMuni-sm.png" alt="Logo Municipalidad" fill className="object-contain p-1" sizes="44px" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">Agustin</p>
              <p className="text-xs text-blue-100/65">Dirección IA</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-300" />
          </div>
        </div>

        <button aria-label="Cerrar sesion" title="Cerrar sesion" className="sidebar-logout mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-blue-100/65 hover:bg-white/[0.07] hover:text-white">
          <LogOut className="h-5 w-5" />
          <span className="sidebar-logout-label">Cerrar sesion</span>
        </button>
      </div>
    </aside>
  );
}

function Header({ active, title, subtitle }: { active: string; title: string; subtitle: string }) {
  return (
    <header className="mb-6 flex items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <MobileSidebar active={active} />
        <div>
          <div className="flex items-center gap-2">
            <span className="relative hidden h-7 w-7 shrink-0 overflow-hidden rounded-lg bg-white ring-1 ring-[var(--line)] sm:block">
              <Image src="/logoMuni-sm.png" alt="Logo Municipalidad" fill className="object-contain p-1" sizes="28px" />
            </span>
            <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--municipal-blue)]">Municipalidad · Dirección de Inteligencia Artificial</p>
          </div>
          <h1 className="text-2xl font-bold tracking-[-0.025em]">{title}</h1>
          <p className="mt-1 text-sm font-normal text-muted">{subtitle}</p>
        </div>
      </div>
      <div className="hidden items-center gap-2 md:flex">
        <ThemeToggle />
        <button className="relative grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_4px_12px_rgba(15,39,71,0.05)]">
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 grid h-4 w-4 place-items-center rounded-full bg-rose-500 text-[9px] font-bold text-white">3</span>
        </button>
        <button className="grid h-11 w-11 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] shadow-[0_4px_12px_rgba(15,39,71,0.05)]"><HelpCircle className="h-5 w-5" /></button>
        <div className="flex h-11 items-center gap-2 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-2 shadow-[0_4px_12px_rgba(15,39,71,0.05)]">
          <div className="relative h-8 w-8 overflow-hidden rounded-lg bg-white">
            <Image src="/logoMuni-sm.png" alt="Logo institucional" fill className="object-contain p-1" sizes="36px" />
          </div>
          <ChevronDown className="h-4 w-4" />
        </div>
      </div>
    </header>
  );
}

function RightPanel() {
  return (
    <aside className="app-right-panel space-y-4 px-3 pb-5 xl:py-4">
      <Card className="p-4">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold tracking-[-0.02em]">Recomendados para tu búsqueda</h2>
            <p className="mt-1 text-xs font-medium text-muted">Compra de 20 notebooks</p>
          </div>
          <Sparkles className="h-5 w-5 text-[var(--municipal-blue)]" />
        </div>
        <div className="space-y-3">
          {recommended.slice(0, 2).map((supplier) => (
            <article key={supplier.name} className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-3">
              <div className="flex items-center gap-3">
                <div className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-bold text-white" style={{ background: supplier.color }}>{supplier.rank}</div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-semibold">{supplier.name}</h3>
                  <p className="text-xs font-medium text-muted">{supplier.area} · {supplier.city}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs font-semibold text-emerald-600"><Star className="h-3 w-3 fill-emerald-500" /> {supplier.rating} <span className="font-medium text-muted">{supplier.label}</span></p>
                </div>
                <div className="text-center">
                  <ScoreRing score={supplier.score} color={supplier.color} />
                  <p className="mt-1 text-[9px] font-medium uppercase tracking-wide text-muted">Confianza</p>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {supplier.details.map((detail) => <span key={detail} className="rounded-md bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] font-medium text-muted">{detail}</span>)}
              </div>
              <Link href={`/proveedores/${supplier.slug}`} className="mt-3 inline-flex rounded-lg border border-[var(--line)] px-3 py-1.5 text-xs font-semibold text-[var(--municipal-blue)]">Ver perfil</Link>
            </article>
          ))}
        </div>
        <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--municipal-blue)] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0759c7]">
          <Download className="h-4 w-4" /> Generar terna en PDF
        </button>
      </Card>

      <Card className="p-4">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-[-0.02em]">Actividad reciente</h2>
          <button className="text-xs font-semibold text-[var(--municipal-blue)]">Ver todas</button>
        </div>
        <div className="space-y-4">
          {activities.slice(0, 3).map((activity) => {
            const Icon = activity.icon;
            return (
              <div key={activity.text} className="flex items-center gap-3">
                <div className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${activity.color}`}><Icon className="h-4 w-4" /></div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{activity.text}</p>
                  <p className="text-xs font-medium text-muted">{activity.time}</p>
                </div>
                {activity.meta ? <span className="text-xs font-semibold text-amber-500">★ {activity.meta}</span> : null}
              </div>
            );
          })}
        </div>
      </Card>
    </aside>
  );
}

function SidebarHandle() {
  return (
    <label
      htmlFor="sidebar-toggle"
      className="sidebar-edge-toggle"
      title="Mostrar u ocultar menu lateral"
    >
      <ChevronLeft className="sidebar-toggle-hide h-4 w-4" strokeWidth={2.5} />
      <ChevronRight className="sidebar-toggle-show h-4 w-4" strokeWidth={2.5} />
      <span className="sr-only">Mostrar u ocultar menu lateral</span>
    </label>
  );
}

export function SearchHero() {
  return (
    <section className="search-hero-panel animate-rise relative overflow-hidden rounded-[18px] border border-white/10 bg-[linear-gradient(120deg,#073b77_0%,#0d6dfd_68%,#1689c7_100%)] p-6 text-white shadow-[0_16px_42px_rgba(6,59,122,0.18)] sm:p-7">
      <div className="relative z-10 max-w-4xl">
        <div className="mb-3 flex w-fit items-center gap-2 text-blue-100">
          <span className="relative h-6 w-6 overflow-hidden rounded-md bg-white">
            <Image src="/logoMuni-sm.png" alt="Logo Municipalidad" fill className="object-contain p-1" sizes="28px" />
          </span>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">Dirección de Inteligencia Artificial</p>
        </div>
        <h2 className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl">¿Qué necesitás comprar o contratar?</h2>
        <p className="mt-2 max-w-2xl text-sm font-normal text-blue-100/80">Describí la necesidad y encontrá proveedores con antecedentes y documentación verificable.</p>
        <SearchHeroForm />
      </div>
    </section>
  );
}

export function AppShell({ active, title, subtitle, children, compact = false }: { active: string; title: string; subtitle: string; children: ReactNode; compact?: boolean }) {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <RobotBackground />
      <RoutePrefetcher />
      <div className={`app-layout-shell relative z-10 ${compact ? "app-layout-shell--compact" : "app-layout-shell--with-panel"}`}>
        <input id="sidebar-toggle" type="checkbox" className="sr-only" aria-label="Mostrar u ocultar menu lateral" />
        <Sidebar active={active} />
        <SidebarHandle />
        <section className="app-main-content min-w-0 px-4 py-5 sm:px-6 lg:px-7">
          <Header active={active} title={title} subtitle={subtitle} />
          {children}
        </section>
        {!compact ? <RightPanel /> : null}
      </div>
    </main>
  );
}










