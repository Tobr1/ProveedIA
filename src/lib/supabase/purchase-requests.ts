import { createClient } from "@/lib/supabase/server";

type PurchaseRequestRow = {
  slug: string;
  title: string;
  description: string;
  category_name: string;
  budget: number | string | null;
  priority: "low" | "medium" | "high" | "urgent";
  status: "draft" | "triage" | "recommended" | "approved" | "contracted";
  due_date: string | null;
  created_at: string;
};

export type PurchaseRequestListItem = {
  slug: string;
  title: string;
  description: string;
  categoryName: string;
  budget: string;
  priority: string;
  status: string;
  dueDate: string;
  requester: string;
};

const priorityLabels = {
  low: "Baja",
  medium: "Media",
  high: "Alta",
  urgent: "Urgente",
};

const statusLabels = {
  draft: "Borrador",
  triage: "Buscando terna",
  recommended: "Terna recomendada",
  approved: "Aprobada",
  contracted: "Contratada",
};

function formatCurrency(value: PurchaseRequestRow["budget"]) {
  if (value === null) return "Sin presupuesto";
  return new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
    maximumFractionDigits: 0,
  }).format(Number(value));
}

function formatDate(value: string | null) {
  if (!value) return "Sin fecha";
  return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value));
}

export async function listPurchaseRequests(): Promise<PurchaseRequestListItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("purchase_requests")
    .select("slug,title,description,category_name,budget,priority,status,due_date,created_at")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error loading purchase requests from Supabase", error.message);
    return [];
  }

  return ((data ?? []) as PurchaseRequestRow[]).map((request) => ({
    slug: request.slug,
    title: request.title,
    description: request.description,
    categoryName: request.category_name,
    budget: formatCurrency(request.budget),
    priority: priorityLabels[request.priority],
    status: statusLabels[request.status],
    dueDate: formatDate(request.due_date),
    requester: "Compras",
  }));
}
