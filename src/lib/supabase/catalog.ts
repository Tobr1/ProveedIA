import { createClient } from "@/lib/supabase/server";

export type CategoryListItem = {
  name: string;
  description: string;
  supplierCount: number;
};

export type DocumentListItem = {
  id: string;
  name: string;
  status: string;
  expiresAt: string | null;
  supplier: {
    slug: string;
    name: string;
    cuit: string;
  };
};

export async function listCategories(): Promise<CategoryListItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("name,description,suppliers(count)")
    .order("name");

  if (error) {
    console.error("Error loading categories from Supabase", error.message);
    return [];
  }

  return (data ?? []).map((category) => ({
    name: category.name,
    description: category.description ?? "",
    supplierCount: Array.isArray(category.suppliers) ? Number(category.suppliers[0]?.count ?? 0) : 0,
  }));
}

export async function listDocuments(): Promise<DocumentListItem[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("documents")
    .select("id,name,status,expires_at,suppliers(slug,business_name,tax_id)")
    .order("expires_at", { ascending: true });

  if (error) {
    console.error("Error loading documents from Supabase", error.message);
    return [];
  }

  return (data ?? []).flatMap((document) => {
    const relation = Array.isArray(document.suppliers) ? document.suppliers[0] : document.suppliers;
    if (!relation) return [];

    return [{
      id: document.id,
      name: document.name,
      status: document.status,
      expiresAt: document.expires_at,
      supplier: {
        slug: relation.slug,
        name: relation.business_name,
        cuit: relation.tax_id,
      },
    }];
  });
}
