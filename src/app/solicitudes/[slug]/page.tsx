import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, ClipboardList, FileText, Sparkles } from "lucide-react";
import { AppShell, Card, ScoreRing } from "@/components/app-shell";
import { getPurchaseRequest, getSupplierBySlug, purchaseRequests } from "@/lib/mock-data";

export function generateStaticParams() {
  return purchaseRequests.map((request) => ({ slug: request.slug }));
}

export default async function SolicitudDetallePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const request = getPurchaseRequest(slug);

  if (!request) notFound();

  const candidates = request.candidates.map(getSupplierBySlug).filter(Boolean);

  return (
    <AppShell active="/solicitudes" title={request.title} subtitle="Detalle de solicitud, criterios y proveedores candidatos." compact>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <Link href="/solicitudes" className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-black text-blue-700 ring-1 ring-[var(--line)]"><ArrowLeft className="h-4 w-4" /> Volver</Link>
        <Link href={`/ternas/${request.slug}`} className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-violet-600/20"><Sparkles className="h-4 w-4" /> Ver terna recomendada</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card className="p-7">
            <div className="mb-5 flex items-center gap-3">
              <ClipboardList className="h-8 w-8 text-blue-600" />
              <div>
                <h2 className="text-2xl font-black">Resumen</h2>
                <p className="text-base font-semibold text-muted">Solicitud creada el {request.createdAt}</p>
              </div>
            </div>
            <p className="text-lg font-semibold leading-8 text-muted">{request.description}</p>
            <div className="mt-6 grid gap-4 md:grid-cols-4">
              <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-sm font-bold text-muted">Rubro</p><p className="mt-1 font-black">{request.categoryName}</p></div>
              <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-sm font-bold text-muted">Presupuesto</p><p className="mt-1 font-black">{request.budget}</p></div>
              <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-sm font-bold text-muted">Prioridad</p><p className="mt-1 font-black">{request.priority}</p></div>
              <div className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><p className="text-sm font-bold text-muted">Estado</p><p className="mt-1 font-black text-blue-600">{request.status}</p></div>
            </div>
          </Card>

          <Card className="p-7">
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 className="text-2xl font-black">Proveedores candidatos</h2>
              <span className="rounded-full bg-blue-100 px-3 py-1 text-sm font-black text-blue-700">{candidates.length} encontrados</span>
            </div>
            <div className="space-y-4">
              {candidates.map((supplier) => supplier ? (
                <Link href={`/proveedores/${supplier.slug}`} key={supplier.slug} className="interactive-card grid gap-4 rounded-2xl bg-[var(--surface-soft)] p-5 ring-1 ring-[var(--line)] md:grid-cols-[1fr_110px_120px] md:items-center">
                  <div>
                    <h3 className="text-lg font-black">{supplier.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted">{supplier.type} - CUIT {supplier.cuit} - {supplier.docs}</p>
                  </div>
                  <p className="text-lg font-black text-amber-500">★ {supplier.rating}</p>
                  <ScoreRing score={supplier.score} color={supplier.score >= 88 ? "#22c55e" : "#2563eb"} />
                </Link>
              ) : null)}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <CheckCircle2 className="mb-4 h-8 w-8 text-emerald-600" />
            <h2 className="text-2xl font-black">Criterios</h2>
            <div className="mt-4 space-y-3">
              {request.criteria.map((criterion) => (
                <div key={criterion} className="rounded-2xl bg-[var(--surface-soft)] p-4 text-sm font-black ring-1 ring-[var(--line)]">{criterion}</div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <FileText className="mb-4 h-8 w-8 text-blue-600" />
            <h2 className="text-2xl font-black">Documentos requeridos</h2>
            <div className="mt-4 space-y-3">
              {request.requiredDocuments.map((doc) => (
                <div key={doc} className="flex items-center gap-3 rounded-2xl bg-[var(--surface-soft)] p-4 text-sm font-black ring-1 ring-[var(--line)]"><CheckCircle2 className="h-4 w-4 text-emerald-600" /> {doc}</div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
