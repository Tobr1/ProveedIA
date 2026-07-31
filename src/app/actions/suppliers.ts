"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/slugify";

function getRequired(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) {
    throw new Error(`Falta completar ${key}`);
  }
  return value;
}

export async function createSupplierAction(formData: FormData) {
  const supabase = await createClient();

  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error("Necesitas iniciar sesion para crear proveedores.");
    }

    const businessName = getRequired(formData, "businessName");
    const taxId = getRequired(formData, "taxId");
    const categoryName = getRequired(formData, "categoryName");

    const { data: category, error: categoryError } = await supabase
      .from("categories")
      .select("id")
      .eq("name", categoryName)
      .single();

    if (categoryError || !category) {
      throw new Error("No encontramos el rubro en Supabase. Ejecuta primero el seed de categorias.");
    }

    const { error } = await supabase.from("suppliers").insert({
      slug: slugify(businessName),
      business_name: businessName,
      tax_id: taxId,
      category_id: category.id,
      contact_name: String(formData.get("contactName") ?? "").trim() || null,
      email: String(formData.get("email") ?? "").trim() || null,
      phone: String(formData.get("phone") ?? "").trim() || null,
      city: String(formData.get("city") ?? "").trim() || null,
      province: String(formData.get("province") ?? "").trim() || null,
      status: "active",
      score: 0,
      rating: 0,
    });

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar el proveedor";
    redirect(`/proveedores/nuevo?error=${encodeURIComponent(message)}`);
  }

  redirect("/proveedores?created=proveedor");
}
