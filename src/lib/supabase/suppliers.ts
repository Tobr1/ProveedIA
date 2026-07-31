import { createClient } from "@/lib/supabase/server";

type CategoryRelation = {
  name: string | null;
} | null;

type SupplierRow = {
  slug: string;
  business_name: string;
  tax_id: string;
  city: string | null;
  status: "active" | "observed" | "suspended";
  score: number;
  rating: number | string;
  categories: CategoryRelation | CategoryRelation[];
};

export type SupplierListItem = {
  slug: string;
  name: string;
  type: string;
  city: string;
  status: string;
  score: number;
  rating: string;
  cuit: string;
  docs: string;
  contracts: string;
  phone?: string;
};

type SupplierProfileRow = SupplierRow & {
  email: string | null;
  phone: string | null;
  contact_name: string | null;
  province: string | null;
  documents: {
    name: string;
    status: string;
    expires_at: string | null;
  }[];
  contracts: {
    title: string;
    amount: number | string | null;
    contracted_at: string;
  }[];
  antecedents: {
    title: string;
    description: string;
    severity: string;
    created_at: string;
  }[];
};

export type SupplierProfile = SupplierListItem & {
  email: string;
  phone: string;
  contactName: string;
  province: string;
  documents: {
    name: string;
    status: string;
    date: string;
  }[];
  history: {
    title: string;
    date: string;
    result: string;
  }[];
  antecedents: {
    title: string;
    date: string;
    result: string;
  }[];
};

function getCategoryName(category: SupplierRow["categories"]) {
  if (Array.isArray(category)) {
    return category[0]?.name ?? "Sin rubro";
  }

  return category?.name ?? "Sin rubro";
}

function getStatusLabel(status: SupplierRow["status"]) {
  if (status === "observed") return "Observado";
  if (status === "suspended") return "Suspendido";
  return "Activo";
}

export async function listSuppliers(): Promise<SupplierListItem[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("suppliers")
    .select("slug,business_name,tax_id,city,status,score,rating,phone,categories(name)")
    .order("business_name", { ascending: true });

  if (error) {
    console.error("Error loading suppliers from Supabase", error.message);
    return [];
  }

  return ((data ?? []) as SupplierRow[]).map((supplier) => ({
    slug: supplier.slug,
    name: supplier.business_name,
    type: getCategoryName(supplier.categories),
    city: supplier.city ?? "Sin ciudad",
    status: getStatusLabel(supplier.status),
    score: supplier.score,
    rating: Number(supplier.rating).toFixed(1),
    cuit: supplier.tax_id,
    docs: "A validar",
    contracts: "Sin contrataciones",
    phone: "phone" in supplier && typeof supplier.phone === "string" ? supplier.phone : undefined,
  }));
}

function formatDate(value: string | null) {
  if (!value) return "Sin fecha";
  return new Intl.DateTimeFormat("es-AR", { day: "2-digit", month: "short", year: "numeric" }).format(new Date(value));
}

function documentStatusLabel(status: string) {
  if (status === "valid") return "Vigente";
  if (status === "review") return "A revisar";
  if (status === "expired") return "Vencida";
  return "Pendiente";
}

export async function getSupplierProfile(slug: string): Promise<SupplierProfile | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("suppliers")
    .select(`
      slug,
      business_name,
      tax_id,
      contact_name,
      email,
      phone,
      city,
      province,
      status,
      score,
      rating,
      categories(name),
      documents(name,status,expires_at),
      contracts(title,amount,contracted_at),
      antecedents(title,description,severity,created_at)
    `)
    .eq("slug", slug)
    .single();

  if (error || !data) {
    return null;
  }

  const supplier = data as SupplierProfileRow;

  return {
    slug: supplier.slug,
    name: supplier.business_name,
    type: getCategoryName(supplier.categories),
    city: supplier.city ?? "Sin ciudad",
    province: supplier.province ?? "Sin provincia",
    status: getStatusLabel(supplier.status),
    score: supplier.score,
    rating: Number(supplier.rating).toFixed(1),
    cuit: supplier.tax_id,
    docs: supplier.documents.some((document) => document.status === "review") ? "A revisar" : "Completa",
    contracts: `${supplier.contracts.length} contrataciones`,
    phone: supplier.phone ?? "",
    email: supplier.email ?? "Sin email",
    contactName: supplier.contact_name ?? "Sin contacto",
    documents: supplier.documents.map((document) => ({
      name: document.name,
      status: documentStatusLabel(document.status),
      date: document.expires_at ? `Vence ${formatDate(document.expires_at)}` : "Sin vencimiento",
    })),
    history: supplier.contracts.map((contract) => ({
      title: contract.title,
      date: formatDate(contract.contracted_at),
      result: contract.amount ? new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(Number(contract.amount)) : "Sin monto",
    })),
    antecedents: supplier.antecedents.map((antecedent) => ({
      title: antecedent.title,
      date: formatDate(antecedent.created_at),
      result: antecedent.description,
    })),
  };
}
