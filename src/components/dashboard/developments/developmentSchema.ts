import { z } from "zod";

export const developmentStageSchema = z.enum([
  "preventa",
  "entrega_inmediata",
  "oferta",
  "otro",
]);

export const developmentStatusSchema = z.enum([
  "registrado",
  "material_recibido",
  "listo_para_campana",
  "en_campana",
  "pausado",
  "cerrado",
]);

export const createDevelopmentSchema = z.object({
  name: z.string().trim().min(2).max(120),
  agreement_partner: z.string().trim().min(2).max(120),
  commission_pct: z
    .number({ invalid_type_error: "Ingresa un número" })
    .min(0)
    .max(100),
  location_colony: z.string().trim().min(2).max(120),
  location_municipality: z.string().trim().min(2).max(120),
  stage: developmentStageSchema,
  price_range: z.string().trim().max(80).optional().or(z.literal("")),
});

export type CreateDevelopmentValues = z.infer<typeof createDevelopmentSchema>;

export function slugify(input: string) {
  return input
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}
