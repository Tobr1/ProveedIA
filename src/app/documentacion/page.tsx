import Link from "next/link";
import { FileCheck2, FileClock, FileText, Upload } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { listDocuments } from "@/lib/supabase/catalog";

function statusLabel(status: string) {
  if (status === "valid") return "Completa";
  if (status === "review") return "Duda";
  if (status === "expired") return "Vencida";
  return "Pendiente";
}

function formatDate(value: string | null) {
  if (!value) return "Sin vencimiento";
  return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value));
}

export default async function DocumentacionPage() {
  const documents = await listDocuments();
  const expiringSoon = documents.filter((document) => {
    if (!document.expiresAt) return false;
    const days = (new Date(document.expiresAt).getTime() - Date.now()) / 86_400_000;
    return days >= 0 && days <= 30;
  }).length;
  const validCount = documents.filter((document) => document.status === "valid").length;
  const completeness = documents.length ? Math.round((validCount / documents.length) * 100) : 0;

  return (
    <AppShell active="/documentacion" title="Documentacion" subtitle="Control documental por proveedor, vencimiento y nivel de completitud." compact>
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="calm-card p-6">
          <FileText className="mb-4 h-7 w-7 text-blue-600" />
          <h2 className="text-lg font-black">Documentos registrados</h2>
          <p className="mt-2 text-4xl font-black">{documents.length}</p>
        </Card>
        <Card className="calm-card p-6">
          <FileCheck2 className="mb-4 h-7 w-7 text-emerald-600" />
          <h2 className="text-lg font-black">Completitud</h2>
          <p className="mt-2 text-4xl font-black">{completeness}%</p>
        </Card>
        <Card className="calm-card p-6">
          <FileClock className="mb-4 h-7 w-7 text-amber-600" />
          <h2 className="text-lg font-black">Proximos a vencer</h2>
          <p className="mt-2 text-4xl font-black">{expiringSoon}</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card className="calm-card overflow-hidden">
          <div className="border-b border-[var(--line)] p-6">
            <h2 className="text-2xl font-black">Estado por documento</h2>
            <p className="mt-1 text-base font-semibold text-muted">Datos cargados en Supabase.</p>
          </div>
          <div className="divide-y divide-[var(--line)]">
            {documents.map((document) => {
              const label = statusLabel(document.status);
              return (
                <Link href={`/proveedores/${document.supplier.slug}`} key={document.id} className="interactive-card subtle-interactive grid gap-4 p-6 md:grid-cols-[1fr_180px_160px_100px] md:items-center">
                  <div>
                    <h3 className="text-lg font-black">{document.supplier.name}</h3>
                    <p className="mt-1 text-sm font-semibold text-muted">{document.name} - CUIT {document.supplier.cuit}</p>
                  </div>
                  <span className={`w-fit rounded-full px-3 py-1 text-sm font-black ${label === "Completa" ? "bg-emerald-100 text-emerald-700" : label === "Duda" ? "bg-violet-100 text-violet-700" : "bg-amber-100 text-amber-700"}`}>{label}</span>
                  <p className="text-sm font-bold text-muted">{formatDate(document.expiresAt)}</p>
                  <p className="text-sm font-black text-blue-600">Abrir</p>
                </Link>
              );
            })}
            {documents.length === 0 ? <p className="p-8 text-center font-bold text-muted">No hay documentos cargados.</p> : null}
          </div>
        </Card>

        <Card className="calm-card p-6">
          <FileCheck2 className="mb-4 h-8 w-8 text-emerald-600" />
          <h2 className="text-2xl font-black">Carga protegida</h2>
          <p className="mt-2 text-base font-semibold text-muted">La subida se habilitara para usuarios institucionales autenticados.</p>
          <button disabled className="mt-5 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-slate-400 px-5 py-4 text-base font-black text-white"><Upload className="h-5 w-5" /> Subir documento</button>
        </Card>
      </div>
    </AppShell>
  );
}
