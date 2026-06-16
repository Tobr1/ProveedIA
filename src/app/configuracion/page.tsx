import { Bell, Database, LockKeyhole, Palette, ShieldCheck, UserCog } from "lucide-react";
import { AppShell, Card } from "@/components/app-shell";
import { ThemeToggle } from "@/components/theme-toggle";

const settings = [
  { title: "Perfil institucional", text: "Municipio, comprador responsable y area operativa.", icon: UserCog },
  { title: "Seguridad", text: "Roles, permisos y trazabilidad de acciones.", icon: LockKeyhole },
  { title: "Alertas", text: "Vencimientos, observaciones y solicitudes pendientes.", icon: Bell },
  { title: "Base de datos", text: "Supabase conectado y listo para reemplazar datos simulados.", icon: Database },
];

const roles = ["Administrador", "Comprador", "Auditor", "Consulta"];
const themes = [
  { name: "Azul institucional", className: "bg-blue-600" },
  { name: "Violeta IA", className: "bg-violet-600" },
  { name: "Verde confianza", className: "bg-emerald-500" },
];

export default function ConfiguracionPage() {
  return (
    <AppShell active="/configuracion" title="Configuracion" subtitle="Ajustes generales del sistema, apariencia y permisos." compact>
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-2xl font-black">Apariencia</h2>
                <p className="mt-1 text-base font-semibold text-muted">El modo claro/oscuro queda guardado en este navegador.</p>
              </div>
              <div className="flex items-center gap-3 rounded-2xl bg-[var(--surface-soft)] p-3 ring-1 ring-[var(--line)]">
                <Palette className="h-5 w-5 text-blue-600" />
                <ThemeToggle />
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {themes.map((theme) => (
                <button key={theme.name} className="interactive-card rounded-2xl bg-[var(--surface-soft)] p-5 text-left ring-1 ring-[var(--line)]">
                  <span className={`mb-4 block h-12 rounded-2xl ${theme.className}`} />
                  <span className="font-black">{theme.name}</span>
                </button>
              ))}
            </div>
          </Card>

          <div className="grid gap-5 md:grid-cols-2">
            {settings.map((setting) => {
              const Icon = setting.icon;
              return (
                <Card key={setting.title} className="p-6">
                  <div className="mb-5 grid h-14 w-14 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-6 w-6" /></div>
                  <h2 className="text-xl font-black">{setting.title}</h2>
                  <p className="mt-2 text-base font-semibold text-muted">{setting.text}</p>
                  <button className="mt-5 rounded-full bg-blue-50 px-4 py-2 text-sm font-black text-blue-700">Configurar</button>
                </Card>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <ShieldCheck className="mb-4 h-8 w-8 text-emerald-600" />
            <h2 className="text-2xl font-black">Roles habilitados</h2>
            <p className="mt-2 text-base font-semibold text-muted">Base visual lista para permisos reales cuando conectemos autenticacion.</p>
            <div className="mt-5 space-y-3">
              {roles.map((role) => (
                <div key={role} className="flex items-center justify-between rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
                  <span className="font-black">{role}</span>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-black text-emerald-700">Activo</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <Database className="mb-4 h-8 w-8 text-blue-600" />
            <h2 className="text-2xl font-black">Base conectada</h2>
            <p className="mt-2 text-base font-semibold text-muted">Supabase ya responde correctamente desde la app. El siguiente paso es reemplazar mock-data por consultas reales.</p>
            <div className="mt-5 rounded-2xl bg-[var(--surface-soft)] p-4 ring-1 ring-[var(--line)]">
              <p className="text-sm font-black text-muted">Estado</p>
              <p className="mt-1 text-2xl font-black text-emerald-600">Conectada</p>
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
