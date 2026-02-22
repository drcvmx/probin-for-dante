import { z } from "zod";

export const appointmentStatusSchema = z.enum([
  "pendiente",
  "confirmada",
  "reprogramada",
  "no_show",
]);
export type AppointmentStatus = z.infer<typeof appointmentStatusSchema>;

export const createAppointmentSchema = z.object({
  submission_id: z.string().uuid(),
  campaign_id: z.string().uuid().optional().nullable(),
  scheduled_at: z.string().datetime(), // ISO
  duration_min: z.number().int().min(10).max(240).default(30),
  status: appointmentStatusSchema.default("pendiente"),
  responsible: z.string().trim().min(2).max(80),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export type CreateAppointmentInput = z.infer<typeof createAppointmentSchema>;

export const appointmentStatusLabels: Record<AppointmentStatus, string> = {
  pendiente: "Pendiente",
  confirmada: "Confirmada",
  reprogramada: "Reprogramada",
  no_show: "No-show",
};
