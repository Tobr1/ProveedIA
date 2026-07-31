import Link from "next/link";
import { ArrowLeft, Bot, ClipboardList, Sparkles } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { categories } from "@/lib/mock-data";
import { DateField } from "@/components/date-field";
import { createPurchaseRequestAction } from "@/app/actions/purchase-requests";
import { createClient } from "@/lib/supabase/server";

const priorities = ["Baja", "Media", "Alta", "Urgente"];
const suggestedCriteria = ["Documentacion vigente", "Antecedentes sin alertas graves", "Cumplimiento historico", "Entrega dentro del plazo", "Experiencia municipal"];

export default async function NuevaSolicitudPage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const error = params?.error;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const canWrite = Boolean(user);

  return (
    <AppShell active="/solicitudes" title="Nueva solicitud" subtitle="Define la necesidad y deja lista la base para generar una terna." compact>
      <div className="mb-5 flex items-center justify-between gap-4">
        <Link href="/solicitudes" className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-black text-blue-700 ring-1 ring-[var(--line)]"><ArrowLeft className="h-4 w-4" /> Volver</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-7">
          <div className="mb-6 flex items-center gap-3">
            <ClipboardList className="h-7 w-7 text-blue-600" />
            <div>
              <h2 className="text-2xl font-black">Datos principales</h2>
              <p className="text-base font-semibold text-muted">Estos campos coinciden con el modelo PurchaseRequest.</p>
            </div>
          </div>

          {error ? (
            <div className="mb-5 rounded-2xl bg-rose-50 p-4 text-sm font-bold text-rose-700 ring-1 ring-rose-100">{error}</div>
          ) : null}
          {!canWrite ? (
            <div className="mb-5 rounded-2xl bg-amber-50 p-4 text-sm font-bold text-amber-800 ring-1 ring-amber-100">Guardar solicitudes requiere iniciar sesion institucional.</div>
          ) : null}

          <form action={createPurchaseRequestAction} className="space-y-5">
            <div>
              <label className="text-sm font-black text-muted">Titulo de la solicitud</label>
              <input name="title" required className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="Ej: Compra de notebooks para area tecnica" />
            </div>

            <div>
              <label className="text-sm font-black text-muted">Descripcion</label>
              <textarea name="description" required className="mt-2 min-h-32 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-semibold outline-none focus:border-blue-500" placeholder="Describe cantidad, alcance, condiciones de entrega, requisitos tecnicos y observaciones." />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="text-sm font-black text-muted">Rubro</label>
                <select name="categoryName" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500">
                  {categories.map((category) => <option key={category.label} value={category.label}>{category.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-black text-muted">Prioridad</label>
                <select name="priority" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500">
                  {priorities.map((priority) => <option key={priority} value={priority}>{priority}</option>)}
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm font-black text-muted">Fecha limite</label>
                <div className="mt-2">
                  <DateField />
                </div>
              </div>
            </div>

            <div>
              <label className="text-sm font-black text-muted">Criterios sugeridos</label>
              <div className="mt-3 flex flex-wrap gap-3">
                {suggestedCriteria.map((criterion) => (
                  <label key={criterion} className="flex cursor-pointer items-center gap-2 rounded-full bg-[var(--surface-soft)] px-4 py-2 text-sm font-black ring-1 ring-[var(--line)]">
                    <input name="criteria" value={criterion} type="checkbox" defaultChecked className="accent-blue-600" /> {criterion}
                  </label>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button type="submit" disabled={!canWrite} className="rounded-2xl bg-blue-600 px-6 py-4 text-base font-black text-white shadow-lg shadow-blue-600/20 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none">Guardar borrador</button>
              <Link href="/ternas/renovacion-notebooks" className="rounded-2xl bg-violet-600 px-6 py-4 text-center text-base font-black text-white shadow-lg shadow-violet-600/20">Simular terna</Link>
            </div>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <Sparkles className="mb-4 h-8 w-8 text-violet-500" />
            <h2 className="text-2xl font-black">Asistencia IA</h2>
            <p className="mt-2 text-base font-semibold text-muted">Cuando conectemos datos, estos campos van a alimentar la busqueda de proveedores, el scoring y la terna recomendada.</p>
          </Card>
          <Card className="p-6">
            <Bot className="mb-4 h-8 w-8 text-emerald-600" />
            <h2 className="text-2xl font-black">Presupuesto estimado</h2>
            <p className="mt-2 text-base font-semibold text-muted">Lo dejamos fuera del formulario principal. A futuro el chatbot podra estimarlo segun descripcion, rubro, cantidades y precios historicos.</p>
            <div className="mt-5 rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
              <p className="text-sm font-black text-muted">Campo futuro</p>
              <p className="mt-1 text-2xl font-black text-emerald-600">Estimacion IA</p>
            </div>
          </Card>
          <Card className="p-6">
            <h2 className="text-2xl font-black">Estructura lista</h2>
            <div className="mt-4 space-y-3 text-sm font-bold text-muted">
              <p>Tabla: PurchaseRequest</p>
              <p>Relaciones: requester y recommendations</p>
              <p>Campos clave: status, priority, criteria, budget, dueDate</p>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

