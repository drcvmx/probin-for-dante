import { useEffect, useMemo, useState } from "react";

import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, FileText, Rocket } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import CampaignCreateDialog from "./CampaignCreateDialog";
import CampaignTimeline from "./CampaignTimeline";
import ProbinCard from "@/components/dashboard/ui/ProbinCard";
import {
  CampaignPhase,
  CampaignStatus,
  campaignPhaseLabels,
  campaignStatusLabels,
  CampaignPipelineStage,
  campaignPipelineStageLabels,
} from "./campaignSchema";

type CampaignRow = {
  id: string;
  development_id: string;
  name: string;
  status: CampaignStatus;
  phase: CampaignPhase;
  pipeline_stage: CampaignPipelineStage;
  monthly_budget: number | null;
  landing_url: string | null;
  start_date: string | null;
  end_date: string | null;
  notes: string | null;
  traffic_planned_date: string | null;
  traffic_started_at: string | null;
  traffic_ad_sets: string | null;
  messages_planned_date: string | null;
  messages_started_at: string | null;
  messages_ad_sets: string | null;
  remarketing_planned_date: string | null;
  remarketing_started_at: string | null;
  remarketing_ad_sets: string | null;
  remarketing_ugc_spec: string | null;
  created_at: string;
};

type DevelopmentRowLite = { id: string; name: string; slug: string };

const statusOptions: CampaignStatus[] = ["planeada", "activa", "pausada", "cerrada"];
const phaseOptions: CampaignPhase[] = [
  "brief",
  "produccion",
  "lanzamiento",
  "optimizacion",
  "cierre",
];

export default function CampaignsPanel() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<CampaignRow[]>([]);
  const [developments, setDevelopments] = useState<DevelopmentRowLite[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [brochureByCampaignId, setBrochureByCampaignId] = useState<
    Record<string, { storage_bucket: string; storage_path: string } | null>
  >({});

  const developmentById = useMemo(() => {
    const map = new Map<string, DevelopmentRowLite>();
    developments.forEach((d) => map.set(d.id, d));
    return map;
  }, [developments]);

  const fetchAll = async () => {
    setIsLoading(true);
    try {
      const [{ data: campaigns, error: campaignsError }, { data: devs, error: devsError }] =
        await Promise.all([
          mockDb.getCampaigns(),
          mockDb.getDevelopments(),
        ]);

      if (campaignsError) throw campaignsError;
      if (devsError) throw devsError;

      setItems((campaigns as any) ?? []);
      setDevelopments((devs as any) ?? []);

      setBrochureByCampaignId({});
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: e?.message || "No se pudieron cargar las campañas.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const daysRunning = (startedAt: string | null) => {
    if (!startedAt) return 0;
    const ms = Date.now() - new Date(startedAt).getTime();
    return Math.max(0, Math.floor(ms / (1000 * 60 * 60 * 24)));
  };

  const openBrochure = async (campaignId: string) => {
    toast({ title: "Demo mode", description: "Brouchure viewer no disponible en demo." });
  };

  const startLaunch = async (c: CampaignRow) => {
    try {
      toast({ title: "Evento registrado (Demo)", description: "Se simuló el inicio de lanzamiento." });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo iniciar." });
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateCampaign = async (
    c: CampaignRow,
    patch: Partial<Pick<CampaignRow, "status" | "phase">> & { note?: string },
  ) => {
    try {
      const { error } = await mockDb.updateCampaign(c.id, {
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.phase ? { phase: patch.phase } : {}),
      } as any);
      if (error) throw error;

      setItems((prev) =>
        prev.map((x) =>
          x.id === c.id
            ? {
              ...x,
              ...(patch.status ? { status: patch.status } : {}),
              ...(patch.phase ? { phase: patch.phase } : {}),
            }
            : x,
        ),
      );
      toast({ title: "Campaña actualizada" });
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: e?.message || "No se pudo actualizar la campaña.",
      });
    }
  };

  const content = useMemo(() => {
    if (isLoading) return <p className="text-muted-foreground">Cargando campañas…</p>;
    if (items.length === 0) return <p className="text-muted-foreground">Aún no hay campañas registradas.</p>;

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((c) => {
          const dev = developmentById.get(c.development_id);
          const isExpanded = expandedId === c.id;

          return (
            <ProbinCard
              key={c.id}
              eyebrow={dev ? `${dev.name} (${dev.slug})` : c.development_id}
              title={c.name}
              right={
                <div className="flex flex-col items-end gap-2">
                  <Badge variant="secondary">{campaignStatusLabels[c.status]}</Badge>
                  <Badge variant="secondary">{campaignPhaseLabels[c.phase]}</Badge>
                  <Badge variant="secondary">{campaignPipelineStageLabels[c.pipeline_stage]}</Badge>
                </div>
              }
              className="hover:-translate-y-0.5"
            >

              <div className="grid grid-cols-1 gap-2">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <Badge variant="outline">Budget: {c.monthly_budget ?? "—"}</Badge>
                  {c.landing_url ? (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(c.landing_url as string, "_blank", "noopener,noreferrer")}
                    >
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Landing
                    </Button>
                  ) : null}
                  <Button variant="outline" size="sm" onClick={() => openBrochure(c.id)}>
                    <FileText className="h-4 w-4 mr-2" />
                    Brochure
                  </Button>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-lg border bg-card p-3">
                  <p className="text-xs text-muted-foreground">Tráfico (días corriendo)</p>
                  <p className="text-xl font-bold text-foreground">{daysRunning(c.traffic_started_at)}</p>
                  {c.traffic_ad_sets ? (
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{c.traffic_ad_sets}</p>
                  ) : null}
                </div>
                <div className="rounded-lg border bg-card p-3">
                  <p className="text-xs text-muted-foreground">Mensajes (días corriendo)</p>
                  <p className="text-xl font-bold text-foreground">{daysRunning(c.messages_started_at)}</p>
                  {c.messages_ad_sets ? (
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{c.messages_ad_sets}</p>
                  ) : null}
                </div>
                <div className="rounded-lg border bg-card p-3">
                  <p className="text-xs text-muted-foreground">Remarketing (días corriendo)</p>
                  <p className="text-xl font-bold text-foreground">{daysRunning(c.remarketing_started_at)}</p>
                  {c.remarketing_ad_sets ? (
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">{c.remarketing_ad_sets}</p>
                  ) : null}
                </div>
              </div>

              {(c.start_date || c.end_date) && (
                <p className="text-sm text-muted-foreground">
                  {c.start_date ? `Inicio: ${c.start_date}` : ""}
                  {c.start_date && c.end_date ? " · " : ""}
                  {c.end_date ? `Fin: ${c.end_date}` : ""}
                </p>
              )}

              {c.notes ? <p className="text-sm text-muted-foreground line-clamp-3">{c.notes}</p> : null}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Estado</p>
                  <Select
                    value={c.status}
                    onValueChange={(v) => updateCampaign(c, { status: v as CampaignStatus })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {statusOptions.map((s) => (
                        <SelectItem key={s} value={s}>
                          {campaignStatusLabels[s]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Fase</p>
                  <Select
                    value={c.phase}
                    onValueChange={(v) => updateCampaign(c, { phase: v as CampaignPhase })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {phaseOptions.map((p) => (
                        <SelectItem key={p} value={p}>
                          {campaignPhaseLabels[p]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="pt-2">
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="default"
                    onClick={() => startLaunch(c)}
                    disabled={c.pipeline_stage !== "preparacion"}
                  >
                    <Rocket className="h-4 w-4 mr-2" />
                    Iniciar Lanzamiento 🚀
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setExpandedId((prev) => (prev === c.id ? null : c.id))}
                  >
                    {isExpanded ? "Ocultar timeline" : "Ver timeline"}
                  </Button>
                </div>
              </div>

              {isExpanded ? <CampaignTimeline campaignId={c.id} /> : null}
            </ProbinCard>
          );
        })}
      </div>
    );
  }, [developmentById, expandedId, isLoading, items]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Campañas</h2>
          <p className="text-muted-foreground">Alta ligada a desarrollo + timeline por fases/estados.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={fetchAll} disabled={isLoading}>
            Actualizar
          </Button>
          <CampaignCreateDialog onCreated={fetchAll} />
        </div>
      </div>

      {content}
    </section>
  );
}
