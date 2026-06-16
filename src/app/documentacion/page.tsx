import Link from "next/link";
import { FileCheck2, FileClock, FileText, Upload } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { suppliers } from "@/lib/mock-data";

const docs = [
  { name: "Constancia fiscal", complete: 94, due: "12 vencen pronto" },
  { name: "Habilitacion municipal", complete: 88, due: "7 vencen pronto" },
  { name: "Seguro / ART", complete: 81, due: "18 vencen pronto" },
  { name: "Declaracion jurada", complete: 96, due: "3 vencen pronto" },
];

export default function DocumentacionPage() {
  return (
    <AppShell active="/documentacion" title="Documentacion" subtitle="Control documental por proveedor, vencimiento y nivel de completitud." compact>
      <div className="grid gap-5 md:grid-cols-4">
        {docs.map((doc) => (
          <Card key={doc.name} className="calm-card p-6">
            <FileText className="mb-4 h-7 w-7 text-blue-600" />
            <h2 className="text-lg font-black">{doc.name}</h2>
            <p className="mt-2 text-4xl font-black tracking-[-0.04em]">{doc.complete}%</p>
            <p className="mt-1 text-sm font-bold text-muted">{doc.due}</p>
            <div className="mt-4 h-3 overflow-hidden rounded-full bg-[var(--surface-soft)] ring-1 ring-[var(--line)]">
              <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-emerald-500" style={{ width: `${doc.complete}%` }} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_340px]">
        <Card className="calm-card overflow-hidden">
          <div className="border-b border-[var(--line)] p-6">
            <h2 className="text-2xl font-black">Estado por proveedor</h2>
            <p className="mt-1 text-base font-semibold text-muted">Resumen para pedir actualizaciones sin entrar al perfil.</p>
          </div>
          <div className="divide-y divide-[var(--line)]">
            {suppliers.map((supplier) => (
              <Link href={`/proveedores/${supplier.slug}`} key={supplier.name} className="interactive-card subtle-interactive grid gap-4 p-6 md:grid-cols-[1fr_160px_150px_120px] md:items-center">
                <div>
                  <h3 className="text-lg font-black">{supplier.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-muted">CUIT {supplier.cuit} - {supplier.type}</p>
                </div>
                <span className={`w-fit rounded-full px-3 py-1 text-sm font-black ${supplier.docs === "Completa" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{supplier.docs}</span>
                <p className="text-sm font-bold text-muted">Ultima revision: Junio</p>
                <p className="text-sm font-black text-blue-600">Abrir</p>
              </Link>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="calm-card p-6">
            <FileClock className="mb-4 h-8 w-8 text-amber-600" />
            <h2 className="text-2xl font-black">23 documentos</h2>
            <p className="mt-2 text-base font-semibold text-muted">Vencen dentro de los proximos 30 dias.</p>
          </Card>
          <Card className="calm-card p-6">
            <FileCheck2 className="mb-4 h-8 w-8 text-emerald-600" />
            <h2 className="text-2xl font-black">Carga asistida</h2>
            <p className="mt-2 text-base font-semibold text-muted">Despues conectaremos storage/base de datos para adjuntos reales.</p>
            <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-base font-black text-white"><Upload className="h-5 w-5" /> Subir documento</button>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}




