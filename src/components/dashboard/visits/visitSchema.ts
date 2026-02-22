import { z } from "zod";

export const visitStatusSchema = z.enum(["agendada", "realizada", "seguimiento", "cerrada"]);
export type VisitStatus = z.infer<typeof visitStatusSchema>;

export const createVisitSchema = z.object({
  appointment_id: z.string().uuid(),
  responsible: z.string().trim().min(2).max(80),
  notes: z.string().trim().max(4000).optional().nullable(),
  next_action_at: z.string().datetime().optional().nullable(),
  next_action_note: z.string().trim().max(2000).optional().nullable(),
});

export type CreateVisitInput = z.infer<typeof createVisitSchema>;

export const visitStatusLabels: Record<VisitStatus, string> = {
  agendada: "Agendada",
  realizada: "Realizada",
  seguimiento: "Seguimiento",
  cerrada: "Cerrada",
};
