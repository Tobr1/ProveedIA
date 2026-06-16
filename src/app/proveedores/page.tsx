import { AppShell } from "@/components/app-shell";
import { ProvidersBrowser } from "@/components/providers-browser";

export default function ProveedoresPage() {
  return (
    <AppShell active="/proveedores" title="Proveedores" subtitle="Gestiona altas, documentacion, antecedentes y calificaciones." compact>
      <ProvidersBrowser />
    </AppShell>
  );
}
