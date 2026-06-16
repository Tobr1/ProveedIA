import Link from "next/link";
import { CalendarCheck, CircleDollarSign, Clock3, FileCheck2 } from "lucide-react";
import { AppShell, Card, MiniLine } from "@/components/app-shell";

const kpis = [
  { label: "Contrataciones activas", value: "38", note: "+8 este mes", icon: CalendarCheck, color: "text-blue-600", line: "#2563eb" },
  { label: "Monto adjudicado", value: "$182M", note: "Presupuesto anual", icon: CircleDollarSign, color: "text-emerald-600", line: "#22c55e" },
  { label: "En evaluacion", value: "12", note: "Pendientes de dictamen", icon: Clock3, color: "text-amber-600", line: "#f59e0b" },
];

const contracts = [
  { title: "Compra de notebooks", supplier: "TecnoSoluciones S.A.", amount: "$18.4M", status: "Adjudicada", date: "14 Jun 2026", href: "/proveedores/tecnosoluciones-sa" },
  { title: "Servicio de limpieza edificios", supplier: "En evaluacion", amount: "$9.8M", status: "Terna generada", date: "12 Jun 2026", href: "/buscar" },
  { title: "Insumos de oficina", supplier: "Insumos del Centro", amount: "$3.1M", status: "Orden emitida", date: "08 Jun 2026", href: "/proveedores/insumos-del-centro" },
  { title: "Mantenimiento vial", supplier: "Construcciones del Sur", amount: "$24.7M", status: "En ejecucion", date: "02 Jun 2026", href: "/proveedores/construcciones-del-sur" },
];

export default function ContratacionesPage() {
  return (
    <AppShell active="/contrataciones" title="Contrataciones" subtitle="Seguimiento de compras, ternas, adjudicaciones y ejecucion." compact>
      <div className="grid gap-5 md:grid-cols-3">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label} className="p-6">
              <div className="flex items-center justify-between gap-5">
                <div>
                  <p className="text-base font-bold text-muted">{kpi.label}</p>
                  <p className="mt-2 text-4xl font-black tracking-[-0.04em]">{kpi.value}</p>
                  <p className={`mt-1 text-sm font-black ${kpi.color}`}>{kpi.note}</p>
                </div>
                <div className="space-y-3 text-right">
                  <Icon className={`ml-auto h-8 w-8 ${kpi.color}`} />
                  <MiniLine color={kpi.line} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card className="overflow-hidden">
          <div className="border-b border-[var(--line)] p-6">
            <h2 className="text-2xl font-black">Procesos recientes</h2>
            <p className="mt-1 text-base font-semibold text-muted">Vista operativa de compras en curso.</p>
          </div>
          <div className="divide-y divide-[var(--line)]">
            {contracts.map((contract) => (
              <Link href={contract.href} key={contract.title} className="interactive-card grid gap-4 p-6 lg:grid-cols-[1fr_170px_130px_140px] lg:items-center">
                <div>
                  <h3 className="text-lg font-black">{contract.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted">{contract.supplier}</p>
                </div>
                <p className="text-xl font-black">{contract.amount}</p>
                <span className="w-fit rounded-full bg-blue-100 px-3 py-1 text-sm font-black text-blue-700">{contract.status}</span>
                <p className="text-sm font-bold text-muted">{contract.date}</p>
              </Link>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="grid h-full content-between gap-6">
            <div>
              <FileCheck2 className="mb-4 h-9 w-9 text-emerald-600" />
              <h2 className="text-2xl font-black">Flujo recomendado</h2>
              <p className="mt-2 text-base font-semibold text-muted">Cada contratacion deberia cerrar con evaluacion del proveedor para alimentar el ranking.</p>
            </div>
            <div className="space-y-3">
              {["Necesidad cargada", "Terna validada", "Documentacion revisada", "Adjudicacion registrada"].map((step, index) => (
                <div key={step} className="flex items-center gap-3 rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-blue-600 text-sm font-black text-white">{index + 1}</span>
                  <span className="font-black">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
