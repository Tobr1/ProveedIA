import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, CalendarCheck, FileText, Mail, MapPin, MessageCircle, Phone, ShieldCheck, Star, UserRound } from "lucide-react";
import { AppShell, Card, ScoreRing } from "@/components/app-shell";
import { getWhatsappHref, suppliers } from "@/lib/mock-data";
import { getSupplierProfile } from "@/lib/supabase/suppliers";

export const dynamic = "force-dynamic";

type SupplierProfilePageProps = {
  params: Promise<{ slug: string }>;
};

const scoreBreakdown = [
  { label: "Cumplimiento", value: "96%", color: "bg-emerald-500" },
  { label: "Entregas a tiempo", value: "94%", color: "bg-blue-500" },
  { label: "Documentacion", value: "Vigente", color: "bg-violet-500" },
  { label: "Antecedentes", value: "Sin alertas", color: "bg-amber-500" },
];

const fallbackDocuments = [
  { name: "Constancia fiscal", status: "Vigente", date: "Vence en 74 dias" },
  { name: "Habilitacion comercial", status: "Vigente", date: "Vence en 120 dias" },
  { name: "Seguro / ART", status: "A revisar", date: "Vence en 18 dias" },
];

const fallbackHistory = [
  { title: "Compra de notebooks", date: "18 May 2026", result: "Entregado en termino" },
  { title: "Renovacion de perifericos", date: "03 Abr 2026", result: "Sin observaciones" },
  { title: "Servicio tecnico preventivo", date: "22 Feb 2026", result: "Calidad alta" },
];

export default async function SupplierProfilePage({ params }: SupplierProfilePageProps) {
  const { slug } = await params;
  const realSupplier = await getSupplierProfile(slug);
  const mockSupplier = suppliers.find((item) => item.slug === slug);
  const supplier = realSupplier ?? mockSupplier;

  if (!supplier) {
    notFound();
  }

  const Icon = "icon" in supplier && supplier.icon ? supplier.icon : Building2;
  const email = "email" in supplier ? supplier.email : "compras@proveedor.com";
  const phone = supplier.phone ?? "3814551200";
  const contactName = "contactName" in supplier ? supplier.contactName : "Laura Gomez";
  const profileDocuments = "documents" in supplier ? supplier.documents : fallbackDocuments;
  const profileContracts = "history" in supplier ? supplier.history : fallbackHistory;
  const profileAntecedents = "antecedents" in supplier ? supplier.antecedents : fallbackHistory;

  return (
    <AppShell active="/proveedores" title={supplier.name} subtitle="Perfil, confiabilidad, documentacion y antecedentes del proveedor." compact>
      <div className="mb-6">
        <Link href="/proveedores" className="inline-flex items-center gap-2 rounded-2xl bg-[var(--surface)] px-4 py-3 text-base font-black text-blue-600 shadow-sm ring-1 ring-[var(--line)]">
          <ArrowLeft className="h-5 w-5" /> Volver a proveedores
        </Link>
      </div>

      <div className="grid gap-7 xl:grid-cols-[1fr_360px]">
        <Card className="p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-600/20">
                <Icon className="h-9 w-9" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-4xl font-black tracking-[-0.04em]">{supplier.name}</h2>
                  <span className={`rounded-full px-4 py-2 text-sm font-black ${supplier.status === "Observado" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{supplier.status}</span>
                </div>
                <p className="mt-2 text-lg font-semibold text-muted">{supplier.type} - {supplier.city} - CUIT {supplier.cuit}</p>
                <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <span className="inline-flex items-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-4 py-3 text-base font-bold ring-1 ring-[var(--line)]"><Mail className="h-5 w-5 text-blue-600" /> {email}</span>
                  <span className="inline-flex items-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-4 py-3 text-base font-bold ring-1 ring-[var(--line)]"><Phone className="h-5 w-5 text-blue-600" /> {phone}</span>
                  <span className="inline-flex items-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-4 py-3 text-base font-bold ring-1 ring-[var(--line)]"><MapPin className="h-5 w-5 text-blue-600" /> {supplier.city}</span>
                  <span className="inline-flex items-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-4 py-3 text-base font-bold ring-1 ring-[var(--line)]"><UserRound className="h-5 w-5 text-blue-600" /> {contactName}</span>
                </div>
              </div>
            </div>
            <div className="rounded-3xl bg-[var(--surface-soft)] p-5 text-center ring-1 ring-[var(--line)]">
              <ScoreRing score={supplier.score} color={supplier.score >= 88 ? "#22c55e" : "#2563eb"} />
              <p className="mt-2 text-base font-black">Indice de confianza</p>
            </div>
          </div>
        </Card>

        <Card className="p-7">
          <h3 className="text-2xl font-black">Resumen rapido</h3>
          <div className="mt-5 space-y-4">
            <div className="flex items-center justify-between rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><span className="font-bold text-muted">Rating</span><span className="flex items-center gap-1 font-black"><Star className="h-5 w-5 fill-emerald-500 text-emerald-500" /> {supplier.rating}</span></div>
            <div className="flex items-center justify-between rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><span className="font-bold text-muted">Contrataciones</span><span className="font-black">{supplier.contracts}</span></div>
            <div className="flex items-center justify-between rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]"><span className="font-bold text-muted">Documentacion</span><span className="font-black">{supplier.docs}</span></div>
          </div>
        </Card>
      </div>

      <div className="mt-7 grid gap-7 xl:grid-cols-3">
        <Card className="p-7 xl:col-span-2">
          <h3 className="text-2xl font-black">Criterios de confiabilidad</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {scoreBreakdown.map((item) => (
              <div key={item.label} className="rounded-2xl bg-[var(--surface-soft)] p-5 ring-1 ring-[var(--line)]">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <p className="font-black">{item.label}</p>
                  <span className="font-black text-blue-600">{item.value}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[var(--line)]"><div className={`h-full w-[86%] rounded-full ${item.color}`} /></div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-7">
          <h3 className="text-2xl font-black">Acciones</h3>
          <div className="mt-5 space-y-3">
            <Link href="/ternas/renovacion-notebooks" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-base font-black text-white shadow-lg shadow-blue-600/20"><ShieldCheck className="h-5 w-5" /> Agregar a terna</Link>
            <a href={getWhatsappHref(phone, supplier.name)} target="_blank" rel="noreferrer" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-4 text-base font-black text-white shadow-lg shadow-emerald-600/20"><MessageCircle className="h-5 w-5" /> Contactar por WhatsApp</a>
            <Link href="/documentacion" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-5 py-4 text-base font-black text-[var(--foreground)] ring-1 ring-[var(--line)]"><FileText className="h-5 w-5" /> Ver documentacion</Link>
            <Link href="/contrataciones" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-5 py-4 text-base font-black text-[var(--foreground)] ring-1 ring-[var(--line)]"><CalendarCheck className="h-5 w-5" /> Registrar contratacion</Link>
          </div>
        </Card>
      </div>

      <div className="mt-7 grid gap-7 xl:grid-cols-3">
        <Card className="p-7">
          <h3 className="text-2xl font-black">Documentacion</h3>
          <div className="mt-5 space-y-3">
            {profileDocuments.map((doc) => (
              <div key={doc.name} className="flex items-center justify-between gap-4 rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                <div><p className="font-black">{doc.name}</p><p className="text-sm font-semibold text-muted">{doc.date}</p></div>
                <span className={`rounded-full px-3 py-1 text-sm font-black ${doc.status === "Vigente" ? "bg-emerald-100 text-emerald-700" : "bg-amber-100 text-amber-700"}`}>{doc.status}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-7">
          <h3 className="text-2xl font-black">Contrataciones recientes</h3>
          <div className="mt-5 space-y-3">
            {profileContracts.map((item) => (
              <div key={item.title} className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                <p className="font-black">{item.title}</p>
                <p className="mt-1 text-sm font-semibold text-muted">{item.date} - {item.result}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-7">
          <details>
            <summary className="cursor-pointer text-2xl font-black">Antecedentes recientes</summary>
            <p className="mt-2 text-sm font-semibold text-muted">Se muestran bajo demanda para no exponer alertas sensibles de entrada.</p>
            <div className="mt-5 space-y-3">
              {profileAntecedents.map((item) => (
                <div key={item.title} className="rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                  <p className="font-black">{item.title}</p>
                  <p className="mt-1 text-sm font-semibold text-muted">{item.date} - {item.result}</p>
                </div>
              ))}
            </div>
          </details>
        </Card>
      </div>
    </AppShell>
  );
}
