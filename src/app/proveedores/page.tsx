import { AppShell } from "@/components/app-shell";
import { ProvidersBrowser } from "@/components/providers-browser";
import { listSuppliers } from "@/lib/supabase/suppliers";

export default async function ProveedoresPage({ searchParams }: { searchParams?: Promise<{ created?: string }> }) {
  const params = await searchParams;
  const created = params?.created;
  const suppliers = await listSuppliers();

  return (
    <AppShell active="/proveedores" title="Proveedores" subtitle="Gestiona altas, documentacion, antecedentes y calificaciones." compact>
      {created ? (
        <div className="mb-5 rounded-2xl bg-emerald-50 p-4 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">Proveedor guardado correctamente.</div>
      ) : null}
      <ProvidersBrowser initialSuppliers={suppliers} />
    </AppShell>
  );
}
