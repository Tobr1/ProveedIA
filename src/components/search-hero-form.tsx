"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useTransition } from "react";
import { Search } from "lucide-react";

export function SearchHeroForm() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const query = String(formData.get("q") ?? "").trim();
    const href = query ? `/buscar?q=${encodeURIComponent(query)}` : "/buscar";

    startTransition(() => {
      router.push(href);
    });
  }

  return (
    <form action="/buscar" method="get" onSubmit={handleSubmit} className="mt-5 flex max-w-3xl items-center rounded-xl border border-white/25 bg-[var(--surface)] p-1.5 shadow-[0_14px_35px_rgba(3,39,82,0.18)]">
      <input
        aria-label="Buscar proveedores"
        name="q"
        className="min-w-0 flex-1 bg-transparent px-4 text-sm font-medium text-[var(--foreground)] outline-none placeholder:text-slate-400 sm:text-base"
        placeholder="Ej: Computadoras, servicio de limpieza, insumos de oficina..."
      />
      <button type="submit" disabled={isPending} className="grid h-12 w-12 place-items-center rounded-lg bg-[var(--municipal-blue)] text-white transition hover:bg-[#0759c7] disabled:opacity-70" aria-label="Buscar">
        <Search className="h-5 w-5" />
      </button>
    </form>
  );
}
