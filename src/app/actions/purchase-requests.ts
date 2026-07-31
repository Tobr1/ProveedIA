"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { slugify } from "@/lib/slugify";

const priorityMap: Record<string, "low" | "medium" | "high" | "urgent"> = {
  Baja: "low",
  Media: "medium",
  Alta: "high",
  Urgente: "urgent",
};

function getRequired(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) {
    throw new Error(`Falta completar ${key}`);
  }
  return value;
}

export async function createPurchaseRequestAction(formData: FormData) {
  const supabase = await createClient();

  try {
    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user) {
      throw new Error("Necesitas iniciar sesion para crear solicitudes.");
    }

    const title = getRequired(formData, "title");
    const description = getRequired(formData, "description");
    const categoryName = getRequired(formData, "categoryName");
    const priorityLabel = getRequired(formData, "priority");
    const dueDate = String(formData.get("dueDate") ?? "").trim();
    const criteria = formData.getAll("criteria").map(String);

    const { error } = await supabase.from("purchase_requests").insert({
      slug: slugify(title),
      title,
      description,
      category_name: categoryName,
      priority: priorityMap[priorityLabel] ?? "medium",
      status: "draft",
      due_date: dueDate || null,
      criteria,
      required_documents: ["Constancia fiscal", "Declaracion jurada"],
    });

    if (error) {
      throw new Error(error.message);
    }
  } catch (error) {
    const message = error instanceof Error ? error.message : "No se pudo guardar la solicitud";
    redirect(`/solicitudes/nueva?error=${encodeURIComponent(message)}`);
  }

  redirect("/solicitudes?created=solicitud");
}
