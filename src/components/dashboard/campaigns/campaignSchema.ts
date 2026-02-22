import { z } from "zod";

export const campaignStatusSchema = z.enum(["planeada", "activa", "pausada", "cerrada"]);
export type CampaignStatus = z.infer<typeof campaignStatusSchema>;

export const campaignPhaseSchema = z.enum([
  "brief",
  "produccion",
  "lanzamiento",
  "optimizacion",
  "cierre",
]);
export type CampaignPhase = z.infer<typeof campaignPhaseSchema>;

export const campaignPipelineStageSchema = z.enum([
  "preparacion",
  "trafico_activo",
  "optimizacion_mensajes",
  "remarketing_ugc",
  "pausado",
  "cerrado",
]);
export type CampaignPipelineStage = z.infer<typeof campaignPipelineStageSchema>;

export const createCampaignSchema = z.object({
  development_id: z.string().uuid(),
  name: z.string().trim().min(2).max(120),
  monthly_budget: z.coerce.number().nonnegative(),
  landing_url: z.string().trim().url("URL inválida"),
  start_date: z.string().trim().optional().nullable(), // YYYY-MM-DD
  end_date: z.string().trim().optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),

  traffic_planned_date: z.string().trim().optional().nullable(),
  traffic_ad_sets: z.string().trim().max(500).optional().nullable(),

  messages_planned_date: z.string().trim().optional().nullable(),
  messages_ad_sets: z.string().trim().max(500).optional().nullable(),

  remarketing_planned_date: z.string().trim().optional().nullable(),
  remarketing_ad_sets: z.string().trim().max(500).optional().nullable(),
  remarketing_ugc_spec: z.string().trim().max(2000).optional().nullable(),
});

export type CreateCampaignInput = z.infer<typeof createCampaignSchema>;

export const campaignStatusLabels: Record<CampaignStatus, string> = {
  planeada: "Planeada",
  activa: "Activa",
  pausada: "Pausada",
  cerrada: "Cerrada",
};

export const campaignPhaseLabels: Record<CampaignPhase, string> = {
  brief: "Brief",
  produccion: "Producción",
  lanzamiento: "Lanzamiento",
  optimizacion: "Optimización",
  cierre: "Cierre",
};

export const campaignPipelineStageLabels: Record<CampaignPipelineStage, string> = {
  preparacion: "Preparación",
  trafico_activo: "Tráfico activo",
  optimizacion_mensajes: "Optimización mensajes",
  remarketing_ugc: "Remarketing UGC",
  pausado: "Pausado",
  cerrado: "Cerrado",
};
