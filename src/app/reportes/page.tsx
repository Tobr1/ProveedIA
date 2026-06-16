import { Download, FileBarChart, PieChart, TrendingUp } from "lucide-react";
import { AppShell, Card, MiniLine } from "@/components/app-shell";
import { categories } from "@/lib/mock-data";

const metrics = [
  { label: "Ahorro estimado", value: "$31M", note: "por comparativas", color: "#22c55e" },
  { label: "Tiempo promedio", value: "6.2 dias", note: "hasta terna", color: "#2563eb" },
  { label: "Confiabilidad", value: "78/100", note: "+6 pts mensual", color: "#7c3aed" },
];

export default function ReportesPage() {
  return (
    <AppShell active="/reportes" title="Reportes" subtitle="Indicadores para explicar decisiones y mejorar compras municipales." compact>
      <div className="grid gap-5 md:grid-cols-3">
        {metrics.map((metric) => (
          <Card key={metric.label} className="p-6">
            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-base font-bold text-muted">{metric.label}</p>
                <p className="mt-2 text-4xl font-black tracking-[-0.04em]">{metric.value}</p>
                <p className="mt-1 text-sm font-black text-emerald-600">{metric.note}</p>
              </div>
              <MiniLine color={metric.color} />
            </div>
          </Card>
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.1fr_.9fr]">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-black">Contrataciones por mes</h2>
              <p className="mt-1 text-base font-semibold text-muted">Volumen simulado para lectura ejecutiva.</p>
            </div>
            <FileBarChart className="h-7 w-7 text-blue-600" />
          </div>
          <div className="flex h-72 items-end gap-4 rounded-3xl bg-[var(--surface-soft)] p-6 ring-1 ring-[var(--line)]">
            {[42, 58, 46, 72, 64, 88, 76, 95, 69, 84, 78, 102].map((height, index) => (
              <div key={index} className="flex flex-1 flex-col items-center gap-3">
                <div className="w-full rounded-t-2xl bg-gradient-to-t from-blue-600 to-sky-400 shadow-lg shadow-blue-600/20" style={{ height: `${height}%` }} />
                <span className="text-xs font-black text-muted">{index + 1}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-black">Distribucion por rubro</h2>
            <PieChart className="h-7 w-7 text-violet-500" />
          </div>
          <div className="space-y-4">
            {categories.slice(0, 6).map((category, index) => (
              <div key={category.label}>
                <div className="mb-2 flex items-center justify-between gap-3">
                  <span className="font-black">{category.icon} {category.label}</span>
                  <span className="text-sm font-black text-muted">{32 - index * 4}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-[var(--surface-soft)] ring-1 ring-[var(--line)]">
                  <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-violet-600" style={{ width: `${32 - index * 4}%` }} />
                </div>
              </div>
            ))}
          </div>
          <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-blue-600 px-5 py-4 text-base font-black text-white shadow-lg shadow-blue-600/20"><Download className="h-5 w-5" /> Exportar reporte</button>
        </Card>
      </div>

      <Card className="mt-6 p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-2xl font-black">Conclusion IA</h2>
            <p className="mt-2 max-w-4xl text-base font-semibold text-muted">La mayor oportunidad esta en reducir procesos repetidos de tecnologia e insumos usando criterios guardados, manteniendo revision documental antes de adjudicar.</p>
          </div>
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-100 text-emerald-700"><TrendingUp className="h-8 w-8" /></div>
        </div>
      </Card>
    </AppShell>
  );
}
