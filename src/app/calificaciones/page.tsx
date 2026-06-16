import Link from "next/link";
import { Award, MessageSquareText, Star, TrendingUp } from "lucide-react";
import { AppShell, Card, MiniLine, ScoreRing } from "@/components/app-shell";
import { suppliers } from "@/lib/mock-data";

const criteria = [
  { label: "Cumplimiento", value: "94%", color: "#22c55e" },
  { label: "Calidad", value: "91%", color: "#2563eb" },
  { label: "Tiempo de entrega", value: "88%", color: "#f59e0b" },
  { label: "Atencion", value: "96%", color: "#7c3aed" },
];

const reviews = [
  { supplier: "TecnoSoluciones S.A.", text: "Entrega completa, soporte rapido y documentacion impecable.", author: "Compras IT", score: "4.9" },
  { supplier: "Insumos del Centro", text: "Muy buena respuesta ante cambios de cantidad solicitada.", author: "Administracion", score: "4.7" },
  { supplier: "Construcciones del Sur", text: "Trabajo ordenado, con buen seguimiento de obra.", author: "Infraestructura", score: "4.8" },
];

export default function CalificacionesPage() {
  return (
    <AppShell active="/calificaciones" title="Calificaciones" subtitle="Evalua desempeno, criterios y experiencia de compra por proveedor." compact>
      <section className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="grid gap-5 md:grid-cols-4">
            {criteria.map((item) => (
              <Card key={item.label} className="p-6">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold text-muted">{item.label}</p>
                    <p className="mt-2 text-4xl font-black tracking-[-0.04em]">{item.value}</p>
                  </div>
                  <MiniLine color={item.color} />
                </div>
              </Card>
            ))}
          </div>

          <Card className="overflow-hidden">
            <div className="border-b border-[var(--line)] p-6">
              <h2 className="text-2xl font-black">Ranking de proveedores</h2>
              <p className="mt-1 text-base font-semibold text-muted">Ordenado por rating promedio y score de confianza.</p>
            </div>
            <div className="divide-y divide-[var(--line)]">
              {suppliers.map((supplier, index) => {
                const Icon = supplier.icon;
                return (
                  <Link href={`/proveedores/${supplier.slug}`} key={supplier.name} className="interactive-card grid gap-5 p-6 md:grid-cols-[52px_1fr_120px_120px] md:items-center">
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-6 w-6" /></div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-lg font-black">#{index + 1} {supplier.name}</h3>
                        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">{supplier.tag}</span>
                      </div>
                      <p className="mt-1 text-sm font-semibold text-muted">{supplier.type} - {supplier.contracts}</p>
                    </div>
                    <p className="flex items-center gap-2 text-xl font-black text-amber-500"><Star className="h-5 w-5 fill-amber-400" /> {supplier.rating}</p>
                    <ScoreRing score={supplier.score} color={supplier.score >= 88 ? "#22c55e" : "#2563eb"} />
                  </Link>
                );
              })}
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-5 flex items-center gap-3">
              <Award className="h-7 w-7 text-blue-600" />
              <h2 className="text-2xl font-black">Pulso general</h2>
            </div>
            <div className="grid place-items-center rounded-3xl bg-[var(--surface-soft)] p-6 ring-1 ring-[var(--line)]">
              <ScoreRing score={91} color="#22c55e" />
              <p className="mt-3 text-center text-base font-bold text-muted">Promedio ponderado de calidad y cumplimiento.</p>
            </div>
          </Card>

          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-2xl font-black">Ultimas opiniones</h2>
              <MessageSquareText className="h-6 w-6 text-violet-500" />
            </div>
            <div className="space-y-4">
              {reviews.map((review) => (
                <article key={review.supplier} className="rounded-2xl bg-[var(--surface-soft)] p-5 ring-1 ring-[var(--line)]">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-black">{review.supplier}</h3>
                    <span className="font-black text-amber-500">★ {review.score}</span>
                  </div>
                  <p className="mt-2 text-sm font-semibold text-muted">{review.text}</p>
                  <p className="mt-3 text-xs font-black uppercase tracking-wide text-blue-600">{review.author}</p>
                </article>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 p-5 text-white">
              <TrendingUp className="h-9 w-9" />
              <div>
                <p className="text-2xl font-black">+6 pts</p>
                <p className="text-sm font-semibold text-blue-50">Mejora mensual en entregas a tiempo.</p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </AppShell>
  );
}
