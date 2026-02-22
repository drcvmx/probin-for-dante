import { useEffect, useMemo, useState } from "react";
import { z } from "zod";
import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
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

import { createAppointmentSchema } from "./appointmentSchema";

type LeadOption = {
  id: string;
  name: string;
  last_name: string | null;
  phone: string;
  email: string;
  form_source: string;
};

type CampaignOption = { id: string; name: string };

function toLocalDatetimeInputValue(date: Date) {
  // YYYY-MM-DDTHH:mm
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default function AppointmentCreateDialog({ onCreated }: { onCreated: () => void }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [leads, setLeads] = useState<LeadOption[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignOption[]>([]);

  const [submissionId, setSubmissionId] = useState<string>("");
  // Radix Select forbids SelectItem value=""; use a non-empty sentinel for "no campaign".
  const [campaignId, setCampaignId] = useState<string>("none");
  const [scheduledLocal, setScheduledLocal] = useState<string>(() =>
    toLocalDatetimeInputValue(new Date(Date.now() + 60 * 60 * 1000)),
  );
  const [durationMin, setDurationMin] = useState<number>(30);
  const [responsible, setResponsible] = useState<string>("Tatiana");
  const [notes, setNotes] = useState<string>("");

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const [{ data: leadsData, error: leadsError }, { data: campData, error: campError }] =
        await Promise.all([
          mockDb.getLeads(),
          mockDb.getCampaigns(),
        ]);

      if (cancelled) return;
      if (leadsError) {
        toast({ variant: "destructive", title: "Error", description: leadsError.message });
        return;
      }
      if (campError) {
        toast({ variant: "destructive", title: "Error", description: campError.message });
        return;
      }

      setLeads((leadsData as any) ?? []);
      setCampaigns((campData as any) ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [open, toast]);

  const selectedLeadLabel = useMemo(() => {
    const l = leads.find((x) => x.id === submissionId);
    if (!l) return "";
    const full = `${l.name}${l.last_name ? ` ${l.last_name}` : ""}`;
    return `${full} · ${l.phone} · ${l.form_source}`;
  }, [leads, submissionId]);

  const reset = () => {
    setSubmissionId("");
    setCampaignId("none");
    setScheduledLocal(toLocalDatetimeInputValue(new Date(Date.now() + 60 * 60 * 1000)));
    setDurationMin(30);
    setResponsible("Tatiana");
    setNotes("");
  };

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      const iso = new Date(scheduledLocal).toISOString();
      const input = createAppointmentSchema.parse({
        submission_id: submissionId,
        campaign_id: campaignId && campaignId !== "none" ? campaignId : null,
        scheduled_at: iso,
        duration_min: durationMin,
        status: "pendiente",
        responsible,
        notes: notes || null,
      });

      const { error } = await mockDb.createAppointment({
        submission_id: input.submission_id,
        campaign_id: input.campaign_id,
        scheduled_at: input.scheduled_at,
        duration_min: input.duration_min,
        status: input.status,
        responsible: input.responsible,
        notes: input.notes,
      } as any);
      if (error) throw error;

      toast({ title: "Cita creada" });
      setOpen(false);
      reset();
      onCreated();
    } catch (e: any) {
      const message =
        e instanceof z.ZodError
          ? e.issues?.[0]?.message || "Datos inválidos"
          : e?.message || "No se pudo crear la cita.";
      toast({ variant: "destructive", title: "Error", description: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Crear cita</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Nueva cita</DialogTitle>
          <DialogDescription>Se liga a un lead y la campaña es opcional.</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Lead</p>
            <Select value={submissionId} onValueChange={setSubmissionId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona un lead" />
              </SelectTrigger>
              <SelectContent>
                {leads.map((l) => (
                  <SelectItem key={l.id} value={l.id}>
                    {l.name}
                    {l.last_name ? ` ${l.last_name}` : ""} · {l.phone} · {l.form_source}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedLeadLabel ? <p className="text-xs text-muted-foreground">{selectedLeadLabel}</p> : null}
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Campaña (opcional)</p>
            <Select value={campaignId} onValueChange={setCampaignId}>
              <SelectTrigger>
                <SelectValue placeholder="Sin campaña" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Sin campaña</SelectItem>
                {campaigns.map((c) => (
                  <SelectItem key={c.id} value={c.id}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Fecha y hora</p>
              <Input
                type="datetime-local"
                value={scheduledLocal}
                onChange={(e) => setScheduledLocal(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Duración (min)</p>
              <Input
                type="number"
                min={10}
                max={240}
                value={durationMin}
                onChange={(e) => setDurationMin(Number(e.target.value || 30))}
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Responsable</p>
            <Input value={responsible} onChange={(e) => setResponsible(e.target.value)} placeholder="Tatiana" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Notas (opcional)</p>
            <Textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Contexto, objeciones, etc."
              className="min-h-24"
            />
          </div>
        </div>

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
