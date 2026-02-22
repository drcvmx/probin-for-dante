import { z } from "zod";

export const closingStatusSchema = z.enum(["en_proceso", "ganado", "perdido"]);
export type ClosingStatus = z.infer<typeof closingStatusSchema>;

export const escrituraStatusSchema = z.enum([
  "sin_iniciar",
  "en_proceso",
  "firmada",
  "inscrita",
]);
export type EscrituraStatus = z.infer<typeof escrituraStatusSchema>;

export const createClosingSchema = z.object({
  visit_id: z.string().uuid(),
  anticipo_amount: z.number().nonnegative().optional().nullable(),
  anticipo_currency: z.string().trim().min(3).max(4).default("MXN"),
  anticipo_paid_at: z.string().datetime().optional().nullable(),
  notes: z.string().trim().max(4000).optional().nullable(),
});

export type CreateClosingInput = z.infer<typeof createClosingSchema>;

export const closingStatusLabels: Record<ClosingStatus, string> = {
  en_proceso: "En proceso",
  ganado: "Ganado",
  perdido: "Perdido",
};

export const escrituraStatusLabels: Record<EscrituraStatus, string> = {
  sin_iniciar: "Sin iniciar",
  en_proceso: "En proceso",
  firmada: "Firmada",
  inscrita: "Inscrita",
};
