import Link from "next/link";
import { AlertTriangle, CheckCircle2, ClipboardCheck, ShieldAlert } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { suppliers } from "@/lib/mock-data";

const checks = [
  { label: "Sin alertas graves", value: "1.193", tone: "text-emerald-600", icon: CheckCircle2 },
  { label: "Observados", value: "42", tone: "text-amber-600", icon: AlertTriangle },
  { label: "Bloqueados", value: "13", tone: "text-rose-600", icon: ShieldAlert },
];

const records = [
  { supplier: "Digital Office SA", type: "Documentacion por vencer", level: "Medio", date: "18 Jun 2026", action: "Solicitar actualizacion" },
  { supplier: "CompuMax SRL", type: "Demora en entrega", level: "Bajo", date: "03 Jun 2026", action: "Monitorear proxima compra" },
  { supplier: "Construcciones del Sur", type: "Inspeccion aprobada", level: "OK", date: "29 May 2026", action: "Mantener habilitado" },
  { supplier: "TecnoSoluciones S.A.", type: "Antecedentes validados", level: "OK", date: "22 May 2026", action: "Sin accion" },
];

export default function AntecedentesPage() {
  return (
    <AppShell active="/antecedentes" title="Antecedentes" subtitle="Controla alertas, historial y validaciones antes de contratar." compact>
      <div className="grid gap-5 md:grid-cols-3">
        {checks.map((check) => {
          const Icon = check.icon;
          return (
            <Card key={check.label} className="p-6">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-base font-bold text-muted">{check.label}</p>
                  <p className={`mt-2 text-4xl font-black ${check.tone}`}>{check.value}</p>
                </div>
                <div className="grid h-16 w-16 place-items-center rounded-2xl bg-[var(--surface-soft)] ring-1 ring-[var(--line)]"><Icon className={`h-8 w-8 ${check.tone}`} /></div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="overflow-hidden">
          <div className="border-b border-[var(--line)] p-6">
            <h2 className="text-2xl font-black">Registro de novedades</h2>
            <p className="mt-1 text-base font-semibold text-muted">Eventos que impactan en la confianza del proveedor.</p>
          </div>
          <div className="divide-y divide-[var(--line)]">
            {records.map((record) => (
              <article key={`${record.supplier}-${record.type}`} className="grid gap-4 p-6 lg:grid-cols-[1fr_130px_130px_180px] lg:items-center">
                <div>
                  <h3 className="text-lg font-black">{record.supplier}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted">{record.type}</p>
                </div>
                <span className={`w-fit rounded-full px-3 py-1 text-sm font-black ${record.level === "OK" ? "bg-emerald-100 text-emerald-700" : record.level === "Medio" ? "bg-amber-100 text-amber-700" : "bg-blue-100 text-blue-700"}`}>{record.level}</span>
                <p className="text-sm font-bold text-muted">{record.date}</p>
                <p className="text-sm font-black text-blue-600">{record.action}</p>
              </article>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-5 flex items-center gap-3">
            <ClipboardCheck className="h-7 w-7 text-blue-600" />
            <h2 className="text-2xl font-black">Matriz rapida</h2>
          </div>
          <div className="space-y-3">
            {suppliers.map((supplier) => (
              <Link href={`/proveedores/${supplier.slug}`} key={supplier.name} className="interactive-card flex items-center justify-between rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                <div>
                  <p className="font-black">{supplier.name}</p>
                  <p className="text-sm font-semibold text-muted">{supplier.docs}</p>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-black ${supplier.status === "Observado" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{supplier.status}</span>
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
