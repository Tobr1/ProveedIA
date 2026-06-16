import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download, FileText, Medal, Sparkles, Star } from "lucide-react";
import { AppShell, Card, ScoreRing } from "@/components/app-shell";
import { getPurchaseRequest, getRecommendationReport, getSupplierBySlug, recommendationReports } from "@/lib/mock-data";

export function generateStaticParams() {
  return recommendationReports.map((report) => ({ slug: report.slug }));
}

export default async function TernaPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const report = getRecommendationReport(slug);

  if (!report) notFound();

  const request = getPurchaseRequest(report.requestSlug);
  if (!request) notFound();

  const rankedSuppliers = report.suppliers.map((item) => ({ ...item, supplier: getSupplierBySlug(item.slug) })).filter((item) => item.supplier);

  return (
    <AppShell active="/solicitudes" title="Terna recomendada" subtitle={`Informe preliminar para ${request.title}.`} compact>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <Link href={`/solicitudes/${request.slug}`} className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-black text-blue-700 ring-1 ring-[var(--line)]"><ArrowLeft className="h-4 w-4" /> Volver al detalle</Link>
        <button className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-5 py-3 text-sm font-black text-white shadow-lg shadow-blue-600/20"><Download className="h-4 w-4" /> Preparar PDF</button>
      </div>

      <Card className="mb-6 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-600 to-violet-600 p-8 text-white">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-wide text-blue-100">Informe generado el {report.generatedAt}</p>
              <h2 className="mt-2 text-4xl font-black tracking-[-0.04em]">{request.title}</h2>
              <p className="mt-3 max-w-4xl text-base font-semibold text-blue-50">{report.summary}</p>
            </div>
            <div className="grid h-20 w-20 place-items-center rounded-3xl bg-white/15 ring-1 ring-white/20"><Sparkles className="h-10 w-10" /></div>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="grid gap-5 lg:grid-cols-3">
            {rankedSuppliers.map((item) => item.supplier ? (
              <Card key={item.slug} className="p-6">
                <div className="mb-5 flex items-start justify-between gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white"><Medal className="h-6 w-6" /></div>
                  <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-black text-amber-700">#{item.rank}</span>
                </div>
                <h3 className="text-xl font-black">{item.supplier.name}</h3>
                <p className="mt-1 text-sm font-semibold text-muted">{item.supplier.type} - {item.supplier.city}</p>
                <div className="mt-5 grid place-items-center rounded-3xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                  <ScoreRing score={item.score} color={item.rank === 1 ? "#22c55e" : item.rank === 2 ? "#2563eb" : "#f59e0b"} />
                  <p className="mt-2 text-sm font-black text-muted">{item.fit}</p>
                </div>
                <div className="mt-5 space-y-3 text-sm font-bold text-muted">
                  <p>Oferta estimada: <span className="font-black text-[var(--foreground)]">{item.price}</span></p>
                  <p>Rating: <span className="font-black text-amber-500">★ {item.supplier.rating}</span></p>
                </div>
                <p className="mt-4 text-sm font-semibold leading-6 text-muted">{item.rationale}</p>
                <Link href={`/proveedores/${item.supplier.slug}`} className="mt-5 inline-flex rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">Ver proveedor</Link>
              </Card>
            ) : null)}
          </div>

          <Card className="p-7">
            <div className="mb-5 flex items-center gap-3">
              <FileText className="h-7 w-7 text-blue-600" />
              <h2 className="text-2xl font-black">Comparativa de criterios</h2>
            </div>
            <div className="overflow-hidden rounded-2xl border border-[var(--line)]">
              <div className="grid grid-cols-[1fr_110px_110px_110px] bg-[var(--surface-soft)] px-5 py-4 text-sm font-black text-muted max-md:hidden">
                <span>Criterio</span><span>#1</span><span>#2</span><span>#3</span>
              </div>
              {request.criteria.map((criterion, index) => (
                <div key={criterion} className="grid gap-3 border-t border-[var(--line)] px-5 py-4 text-sm font-bold md:grid-cols-[1fr_110px_110px_110px]">
                  <span>{criterion}</span>
                  <span className="text-emerald-600">{96 - index * 2}%</span>
                  <span className="text-blue-600">{90 - index * 2}%</span>
                  <span className="text-amber-600">{84 - index * 2}%</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <Star className="mb-4 h-8 w-8 fill-amber-400 text-amber-400" />
            <h2 className="text-2xl font-black">Recomendacion final</h2>
            <p className="mt-3 text-base font-semibold leading-7 text-muted">Avanzar con el proveedor rankeado #1, dejando constancia de criterios comparados y manteniendo al #2 como alternativa valida.</p>
          </Card>
          <Card className="p-6">
            <h2 className="text-2xl font-black">Datos para PDF</h2>
            <div className="mt-4 space-y-3 text-sm font-bold text-muted">
              <p>Solicitud: {request.title}</p>
              <p>Presupuesto: {request.budget}</p>
              <p>Rubro: {request.categoryName}</p>
              <p>Vencimiento: {request.dueDate}</p>
              <p>Estado: {request.status}</p>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
