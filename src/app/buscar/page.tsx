import Link from "next/link";
import { Building2, Filter, Search, Sparkles } from "lucide-react";
import { AppShell, Card, ScoreRing, SearchHero } from "@/components/app-shell";
import { purchaseRequests } from "@/lib/mock-data";
import { listSuppliers } from "@/lib/supabase/suppliers";

export default async function BuscarPage({ searchParams }: { searchParams?: Promise<{ q?: string }> }) {
  const params = await searchParams;
  const query = params?.q?.trim() ?? "";
  const normalized = query.toLowerCase();
  const suppliers = await listSuppliers();
  const matchingRequests = normalized
    ? purchaseRequests.filter((request) =>
        [request.title, request.description, request.categoryName, request.status, ...request.criteria].some((value) => value.toLowerCase().includes(normalized)),
      )
    : [];
  const candidateSlugs = new Set(matchingRequests.flatMap((request) => request.candidates));
  const filteredSuppliers = normalized
    ? suppliers.filter((supplier) => {
        const directMatch = [supplier.name, supplier.type, supplier.city, supplier.cuit, supplier.docs].some((value) => value.toLowerCase().includes(normalized));
        return directMatch || candidateSlugs.has(supplier.slug);
      })
    : suppliers;
  const matchedCandidateNames = matchingRequests
    .flatMap((request) => request.candidates)
    .flatMap((slug) => {
      const supplier = suppliers.find((item) => item.slug === slug);
      return supplier ? [supplier.name] : [];
    });

  return (
    <AppShell active="/buscar" title="Buscar proveedores" subtitle="Converti una necesidad de compra en una terna recomendada.">
      <SearchHero />

      <div className="mt-5 grid gap-5 lg:grid-cols-[1fr_360px]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-black">{query ? `Resultados para "${query}"` : "Resultados sugeridos"}</h2>
              <p className="mt-1 text-sm font-semibold text-muted">{filteredSuppliers.length} proveedores coinciden con la busqueda, solicitudes relacionadas y documentacion.</p>
              {matchedCandidateNames.length > 0 ? (
                <p className="mt-2 text-xs font-bold text-blue-600">Incluye candidatos sugeridos para solicitudes similares: {matchedCandidateNames.slice(0, 3).join(", ")}</p>
              ) : null}
            </div>
            <button className="hidden items-center gap-2 rounded-2xl bg-[var(--surface-soft)] px-4 py-3 text-sm font-black text-[var(--foreground)] sm:flex"><Filter className="h-4 w-4" /> Filtros</button>
          </div>
          <div className="space-y-3">
            {filteredSuppliers.map((supplier) => {
              const Icon = Building2;
              return (
                <article key={supplier.name} className="grid gap-4 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-4 shadow-sm md:grid-cols-[48px_1fr_110px] md:items-center">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-white"><Icon className="h-6 w-6" /></div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-black">{supplier.name}</h3>
                      <span className={`rounded-full px-3 py-1 text-xs font-black ${supplier.status === "Observado" ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"}`}>{supplier.status}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-muted">{supplier.type} - {supplier.city} - CUIT {supplier.cuit}</p>
                    <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold text-muted">
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1">{supplier.contracts}</span>
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1">Docs: {supplier.docs}</span>
                      <span className="rounded-full bg-[var(--surface-soft)] px-3 py-1">Rating {supplier.rating}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between md:block md:text-center">
                    <ScoreRing score={supplier.score} color={supplier.score >= 88 ? "#22c55e" : supplier.score >= 84 ? "#2563eb" : "#f59e0b"} />
                    <Link href={`/proveedores/${supplier.slug}`} className="rounded-full bg-blue-50 px-4 py-2 text-xs font-black text-blue-700 md:mt-2">Ver perfil</Link>
                  </div>
                </article>
              );
            })}
            {filteredSuppliers.length === 0 ? (
              <div className="rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-8 text-center">
                <p className="text-xl font-black">No encontramos coincidencias</p>
                <p className="mt-2 text-sm font-semibold text-muted">Proba con otro rubro, proveedor, ciudad o CUIT.</p>
              </div>
            ) : null}
          </div>
        </Card>

        <Card className="p-5">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-violet-500" />
            <h2 className="text-xl font-black">Criterios de recomendacion</h2>
          </div>
          <div className="space-y-3">
            {["Rubro compatible", "Documentacion vigente", "Cumplimiento mayor a 85%", "Antecedentes sin alertas graves", "Historial de contrataciones municipales"].map((criterion) => (
              <div key={criterion} className="flex items-center gap-3 rounded-2xl bg-[var(--surface-soft)] p-3 text-sm font-bold text-[var(--foreground)] ring-1 ring-[var(--line)]">
                <Search className="h-4 w-4 text-blue-600" /> {criterion}
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-gradient-to-br from-blue-600 to-violet-600 p-5 text-white">
            <p className="text-sm font-bold opacity-80">Siguiente paso</p>
            <h3 className="mt-1 text-2xl font-black">Generar terna</h3>
            <p className="mt-2 text-sm font-medium text-blue-50">El sistema seleccionara 3 proveedores y preparara una justificacion exportable.</p>
            <button className="mt-4 w-full rounded-2xl bg-[var(--surface)] px-4 py-3 text-sm font-black text-blue-700">Crear recomendacion</button>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
