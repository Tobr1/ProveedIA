"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { navItems, purchaseRequests, recommendationReports, suppliers } from "@/lib/mock-data";

export function RoutePrefetcher() {
  const router = useRouter();

  useEffect(() => {
    const routes = new Set([
      ...navItems.map((item) => item.href),
      ...suppliers.map((supplier) => `/proveedores/${supplier.slug}`),
      ...purchaseRequests.map((request) => `/solicitudes/${request.slug}`),
      ...recommendationReports.map((report) => `/ternas/${report.slug}`),
      "/solicitudes/nueva",
      "/proveedores/nuevo",
    ]);

    const warmup = window.setTimeout(() => {
      routes.forEach((route) => router.prefetch(route));
    }, 500);

    return () => window.clearTimeout(warmup);
  }, [router]);

  return null;
}


