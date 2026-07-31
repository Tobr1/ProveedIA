import Link from "next/link";
import { ArrowLeft, Building2, FileText, Save, ShieldCheck } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { categories } from "@/lib/mock-data";
import { createSupplierAction } from "@/app/actions/suppliers";
import { createClient } from "@/lib/supabase/server";

const documents = ["Constancia fiscal", "Habilitacion municipal", "Seguro / ART", "Declaracion jurada"];

export default async function NuevoProveedorPage({ searchParams }: { searchParams?: Promise<{ error?: string }> }) {
  const params = await searchParams;
  const error = params?.error;
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const canWrite = Boolean(user);

  return (
    <AppShell active="/proveedores" title="Nuevo proveedor" subtitle="Alta preliminar preparada para conectarse a la base de datos." compact>
      <div className="mb-5">
        <Link href="/proveedores" className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-sm font-black text-blue-700 ring-1 ring-[var(--line)]"><ArrowLeft className="h-4 w-4" /> Volver</Link>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card className="p-7">
          <div className="mb-6 flex items-center gap-3">
            <Building2 className="h-7 w-7 text-blue-600" />
            <div>
              <h2 className="text-2xl font-black">Datos del proveedor</h2>
              <p className="text-base font-semibold text-muted">Luego estos campos se guardaran en Supplier.</p>
            </div>
          </div>

          {error ? (
            <div className="mb-5 rounded-2xl bg-rose-50 p-4 text-sm font-bold text-rose-700 ring-1 ring-rose-100">{error}</div>
          ) : null}
          {!canWrite ? (
            <div className="mb-5 rounded-2xl bg-amber-50 p-4 text-sm font-bold text-amber-800 ring-1 ring-amber-100">El alta se habilitara cuando iniciemos sesion institucional.</div>
          ) : null}

          <form action={createSupplierAction} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="text-sm font-black text-muted">Razon social</label>
                <input name="businessName" required className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="Ej: Proveedor Municipal S.A." />
              </div>
              <div>
                <label className="text-sm font-black text-muted">CUIT</label>
                <input name="taxId" required className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="30-00000000-0" />
              </div>
              <div>
                <label className="text-sm font-black text-muted">Rubro</label>
                <select name="categoryName" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500">
                  {categories.map((category) => <option key={category.label} value={category.label}>{category.label}</option>)}
                </select>
              </div>
              <div>
                <label className="text-sm font-black text-muted">Email</label>
                <input name="email" type="email" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="compras@proveedor.com" />
              </div>
              <div>
                <label className="text-sm font-black text-muted">Telefono</label>
                <input name="phone" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="381 000-0000" />
              </div>
              <div>
                <label className="text-sm font-black text-muted">Ciudad</label>
                <input name="city" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="San Miguel de Tucuman" />
              </div>
              <div>
                <label className="text-sm font-black text-muted">Provincia</label>
                <input name="province" className="mt-2 w-full rounded-2xl border border-[var(--line)] bg-[var(--surface-soft)] px-4 py-4 text-base font-bold outline-none focus:border-blue-500" placeholder="Tucuman" />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row">
              <button type="submit" disabled={!canWrite} className="inline-flex items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 py-4 text-base font-black text-white shadow-lg shadow-blue-600/20 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:shadow-none"><Save className="h-5 w-5" /> Guardar proveedor</button>
              <Link href="/proveedores" className="rounded-2xl bg-[var(--surface-soft)] px-6 py-4 text-center text-base font-black text-[var(--foreground)] ring-1 ring-[var(--line)]">Cancelar</Link>
            </div>
          </form>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <ShieldCheck className="mb-4 h-8 w-8 text-emerald-600" />
            <h2 className="text-2xl font-black">Validacion institucional</h2>
            <p className="mt-2 text-base font-semibold text-muted">La base ya esta conectada. El alta requiere una sesion autenticada para respetar las politicas de seguridad.</p>
          </Card>
          <Card className="p-6">
            <FileText className="mb-4 h-8 w-8 text-blue-600" />
            <h2 className="text-2xl font-black">Documentacion inicial</h2>
            <div className="mt-4 space-y-3">
              {documents.map((doc) => <div key={doc} className="rounded-2xl bg-[var(--surface-soft)] p-4 text-sm font-black ring-1 ring-[var(--line)]">{doc}</div>)}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
