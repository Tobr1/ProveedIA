import Link from "next/link";
import { BriefcaseBusiness, Plus, Sparkles, Users } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { purchaseRequests as mockPurchaseRequests } from "@/lib/mock-data";
import { listPurchaseRequests } from "@/lib/supabase/purchase-requests";

const funnel = [
  { label: "Borradores", value: "4" },
  { label: "Con terna", value: "7" },
  { label: "En evaluacion", value: "5" },
  { label: "Cerradas", value: "18" },
];

function statusClass(status: string) {
  if (status.includes("Terna")) return "bg-emerald-100 text-emerald-700";
  if (status.includes("Borrador")) return "bg-slate-100 text-slate-700";
  return "bg-blue-100 text-blue-700";
}

export default async function SolicitudesPage({ searchParams }: { searchParams?: Promise<{ created?: string }> }) {
  const params = await searchParams;
  const created = params?.created;
  const realPurchaseRequests = await listPurchaseRequests();
  const purchaseRequests = realPurchaseRequests.length ? realPurchaseRequests : mockPurchaseRequests;

  return (
    <AppShell active="/solicitudes" title="Solicitudes" subtitle="Carga necesidades de compra y transformalas en ternas justificadas." compact>
      {created ? (
        <div className="mb-5 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">Solicitud guardada correctamente.</div>
      ) : null}

      <div className="mb-6 flex flex-col gap-4 rounded-[24px] bg-gradient-to-r from-blue-600 to-violet-600 p-7 text-white shadow-[0_24px_70px_rgba(37,99,235,.28)] lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-black uppercase tracking-wide text-blue-100">Nuevo proceso</p>
          <h2 className="mt-2 text-3xl font-black tracking-[-0.04em]">Crear solicitud con asistencia IA</h2>
          <p className="mt-2 max-w-2xl text-base font-semibold text-blue-50">Describe que necesita el municipio y ProveedIA sugiere rubro, criterios y proveedores aptos.</p>
        </div>
        <Link href="/solicitudes/nueva" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 text-base font-black text-blue-700"><Plus className="h-5 w-5" /> Nueva solicitud</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_340px]">
        <div className="space-y-5">
          {purchaseRequests.map((request) => (
            <Card key={request.slug} className="p-6">
              <div className="grid gap-5 lg:grid-cols-[56px_1fr_190px] lg:items-center">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-600 text-white"><BriefcaseBusiness className="h-6 w-6" /></div>
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-xl font-black">{request.title}</h3>
                    <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1 text-xs font-black text-muted ring-1 ring-[var(--line)]">{request.categoryName}</span>
                    <span className={`rounded-full px-3 py-1 text-xs font-black ${statusClass(request.status)}`}>{request.status}</span>
                  </div>
                  <p className="mt-2 max-w-3xl text-sm font-semibold text-muted">{request.description}</p>
                  <div className="mt-3 flex flex-wrap gap-2 text-sm font-bold text-muted">
                    <span>Prioridad: {request.priority}</span>
                    <span>Vence: {request.dueDate}</span>
                    <span>Area: {request.requester}</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 lg:justify-end lg:text-right">
                  <p className="w-full text-2xl font-black">{request.budget}</p>
                  <Link href={`/solicitudes/${request.slug}`} className="rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">Ver detalle</Link>
                  <Link href={`/ternas/${request.slug}`} className="rounded-full bg-violet-50 px-4 py-2 text-sm font-black text-violet-700">Terna</Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-black">Embudo</h2>
              <Users className="h-6 w-6 text-blue-600" />
            </div>
            <div className="space-y-3">
              {funnel.map((item) => (
                <div key={item.label} className="flex items-center justify-between rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                  <span className="font-black">{item.label}</span>
                  <span className="text-2xl font-black text-blue-600">{item.value}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-6">
            <Sparkles className="mb-4 h-8 w-8 text-violet-500" />
            <h2 className="text-2xl font-black">Sugerencia</h2>
            <p className="mt-2 text-base font-semibold text-muted">Hay solicitudes que pueden resolverse reutilizando criterios ya validados en contrataciones anteriores.</p>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
