import { useEffect, useMemo, useState } from "react";
import { z } from "zod";

import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { createCampaignSchema } from "./campaignSchema";
import CampaignPhaseFields from "./CampaignPhaseFields";
import FileUploadField from "@/components/dashboard/ui/FileUploadField";

type DevelopmentOption = { id: string; name: string; slug: string };

export default function CampaignCreateDialog({
  onCreated,
}: {
  onCreated: () => void;
}) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [developments, setDevelopments] = useState<DevelopmentOption[]>([]);
  const [developmentId, setDevelopmentId] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [monthlyBudget, setMonthlyBudget] = useState<string>("");
  const [landingUrl, setLandingUrl] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const [brochureMode] = useState<"upload">("upload");
  const [brochureFile, setBrochureFile] = useState<File | null>(null);

  const [trafficPlannedDate, setTrafficPlannedDate] = useState<string>("");
  const [trafficAdSets, setTrafficAdSets] = useState<string>("");

  const [messagesPlannedDate, setMessagesPlannedDate] = useState<string>("");
  const [messagesAdSets, setMessagesAdSets] = useState<string>("");

  const [remarketingPlannedDate, setRemarketingPlannedDate] = useState<string>("");
  const [remarketingAdSets, setRemarketingAdSets] = useState<string>("");
  const [remarketingUgcSpec, setRemarketingUgcSpec] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const { data, error } = await mockDb.getDevelopments();
      if (!cancelled) {
        if (error) {
          toast({
            variant: "destructive",
            title: "Error",
            description: error.message,
          });
          return;
        }
        setDevelopments((data as any) ?? []);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [open, toast]);

  const developmentLabel = useMemo(() => {
    const d = developments.find((x) => x.id === developmentId);
    return d ? `${d.name} (${d.slug})` : "";
  }, [developmentId, developments]);

  const reset = () => {
    setDevelopmentId("");
    setName("");
    setMonthlyBudget("");
    setLandingUrl("");
    setStartDate("");
    setEndDate("");
    setNotes("");
    // brochureMode is fixed to upload
    setBrochureFile(null);
    setTrafficPlannedDate("");
    setTrafficAdSets("");
    setMessagesPlannedDate("");
    setMessagesAdSets("");
    setRemarketingPlannedDate("");
    setRemarketingAdSets("");
    setRemarketingUgcSpec("");
  };

  const uploadCampaignBrochure = async (args: {
    campaignId: string;
    file: File;
  }) => {
    // Simulamos la carga de archivo para la demo
    await new Promise((resolve) => setTimeout(resolve, 500));
  };

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      if (!brochureFile) throw new Error("Sube el brochure PDF de la campaña.");

      const input = createCampaignSchema.parse({
        development_id: developmentId,
        name,
        monthly_budget: monthlyBudget,
        landing_url: landingUrl,
        start_date: startDate || null,
        end_date: endDate || null,
        notes: notes || null,

        traffic_planned_date: trafficPlannedDate || null,
        traffic_ad_sets: trafficAdSets || null,

        messages_planned_date: messagesPlannedDate || null,
        messages_ad_sets: messagesAdSets || null,

        remarketing_planned_date: remarketingPlannedDate || null,
        remarketing_ad_sets: remarketingAdSets || null,
        remarketing_ugc_spec: remarketingUgcSpec || null,
      });

      const { error: insertError } = await mockDb.createCampaign({
        development_id: input.development_id,
        name: input.name,
        monthly_budget: input.monthly_budget ? Number(input.monthly_budget) : null,
        landing_url: input.landing_url,
        start_date: input.start_date,
        end_date: input.end_date,
        notes: input.notes,
        pipeline_stage: "preparacion",
        status: "planeada",
        phase: "brief",
        traffic_planned_date: input.traffic_planned_date,
        traffic_ad_sets: input.traffic_ad_sets,
        messages_planned_date: input.messages_planned_date,
        messages_ad_sets: input.messages_ad_sets,
        remarketing_planned_date: input.remarketing_planned_date,
        remarketing_ad_sets: input.remarketing_ad_sets,
        remarketing_ugc_spec: input.remarketing_ugc_spec,
      } as any);

      if (insertError) throw insertError;

      // Mocked ID for upload success simulation
      const mockInsertedId = `camp-${Date.now()}`;

      // Brochure (upload only)
      await uploadCampaignBrochure({ campaignId: mockInsertedId, file: brochureFile });

      // Mock timeline event
      await new Promise((r) => setTimeout(r, 200));

      toast({ title: "Campaña creada" });
      setOpen(false);
      reset();
      onCreated();
    } catch (e: any) {
      const message =
        e instanceof z.ZodError
          ? e.issues?.[0]?.message || "Datos inválidos"
          : e?.message || "No se pudo crear la campaña.";
      toast({ variant: "destructive", title: "Error", description: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Crear campaña</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl max-h-[85vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Nueva campaña</DialogTitle>
          <DialogDescription>
            Ligada a un desarrollo, con fase y estado inicial.
          </DialogDescription>
        </DialogHeader>

        <ScrollArea className="-mx-6 px-6 max-h-[65vh]">
          <div className="space-y-4 pb-2">
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Desarrollo</p>
              <Select value={developmentId} onValueChange={setDevelopmentId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecciona un desarrollo" />
                </SelectTrigger>
                <SelectContent>
                  {developments.map((d) => (
                    <SelectItem key={d.id} value={d.id}>
                      {d.name} ({d.slug})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Nombre de campaña</p>
              <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Meta Ads Ene 2026" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Presupuesto mensual</p>
                <Input
                  inputMode="decimal"
                  value={monthlyBudget}
                  onChange={(e) => setMonthlyBudget(e.target.value)}
                  placeholder="Ej: 50000"
                />
                <p className="text-xs text-muted-foreground">Monto numérico (MXN).</p>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Landing page</p>
                <Input
                  value={landingUrl}
                  onChange={(e) => setLandingUrl(e.target.value)}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Brochure oficial</p>

              <div className="mt-3">
                <FileUploadField
                  label="Brochure PDF"
                  accept="application/pdf"
                  variant="accent"
                  kind="pdf"
                  files={brochureFile ? [brochureFile] : []}
                  onChange={(files) => setBrochureFile(files[0] ?? null)}
                  helperText={<span>Obligatorio</span>}
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Inicio (opcional)</p>
                <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">Fin (opcional)</p>
                <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-medium text-foreground">Fases de campaña</p>
              <CampaignPhaseFields
                title="Tráfico"
                plannedDate={trafficPlannedDate}
                onPlannedDateChange={setTrafficPlannedDate}
                adSets={trafficAdSets}
                onAdSetsChange={setTrafficAdSets}
              />
              <CampaignPhaseFields
                title="Mensajes"
                plannedDate={messagesPlannedDate}
                onPlannedDateChange={setMessagesPlannedDate}
                adSets={messagesAdSets}
                onAdSetsChange={setMessagesAdSets}
              />
              <CampaignPhaseFields
                title="Remarketing UGC"
                plannedDate={remarketingPlannedDate}
                onPlannedDateChange={setRemarketingPlannedDate}
                adSets={remarketingAdSets}
                onAdSetsChange={setRemarketingAdSets}
                extraLabel="Especificaciones UGC"
                extraValue={remarketingUgcSpec}
                onExtraValueChange={setRemarketingUgcSpec}
                extraPlaceholder="Guion, tipo de creator, puntos clave, etc."
              />
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Notas (opcional)</p>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Objetivo, presupuesto, públicos, etc."
                className="min-h-24"
              />
            </div>
          </div>
        </ScrollArea>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} disabled={isLoading}>
            Cancelar
          </Button>
          <Button onClick={onSubmit} disabled={isLoading}>
            {isLoading ? "Creando…" : "Crear"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
