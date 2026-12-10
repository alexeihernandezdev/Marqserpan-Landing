import type { LeadType } from "@/lib/validation/lead-constants";

/** Las categorías de repuestos empiezan por "repuestos" ("repuestos", "repuestos-maquinas-de-cafe"…). */
export function isSparePartCategory(categorySlug: string): boolean {
  return categorySlug === "repuestos" || categorySlug.startsWith("repuestos-");
}

/** Tipo de solicitud que se preselecciona al cotizar un producto de esa categoría. */
export function leadTypeForCategory(categorySlug: string): LeadType {
  return isSparePartCategory(categorySlug) ? "repuesto" : "equipo";
}
