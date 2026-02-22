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

import { createClosingSchema } from "./closingSchema";

type VisitOption = {
  id: string;
  appointment_id: string;
  status: string;
  responsible: string;
  updated_at: string;
};

type AppointmentLite = { id: string; submission_id: string; campaign_id: string | null; scheduled_at: string };
type LeadLite = { id: string; name: string; last_name: string | null; phone: string; form_source: string };

function toLocalDatetimeInputValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default function ClosingCreateDialog({ onCreated }: { onCreated: () => void }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [visits, setVisits] = useState<VisitOption[]>([]);
  const [appointments, setAppointments] = useState<AppointmentLite[]>([]);
  const [leads, setLeads] = useState<LeadLite[]>([]);

  const [visitId, setVisitId] = useState<string>("");
  const [anticipoAmount, setAnticipoAmount] = useState<string>("");
  const [anticipoCurrency, setAnticipoCurrency] = useState<string>("MXN");
  const [anticipoPaidLocal, setAnticipoPaidLocal] = useState<string>("");
  const [notes, setNotes] = useState<string>("");

  const appointmentById = useMemo(() => {
    const map = new Map<string, AppointmentLite>();
    appointments.forEach((a) => map.set(a.id, a));
    return map;
  }, [appointments]);

  const leadById = useMemo(() => {
    const map = new Map<string, LeadLite>();
    leads.forEach((l) => map.set(l.id, l));
    return map;
  }, [leads]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const [visRes, apptRes, leadRes] = await Promise.all([
        mockDb.getVisits(),
        mockDb.getAppointments(),
        mockDb.getLeads(),
      ]);
      if (cancelled) return;
      if (visRes.error) {
        toast({ variant: "destructive", title: "Error", description: visRes.error.message });
        return;
      }
      if (apptRes.error) {
        toast({ variant: "destructive", title: "Error", description: apptRes.error.message });
        return;
      }
      if (leadRes.error) {
        toast({ variant: "destructive", title: "Error", description: leadRes.error.message });
        return;
      }
      setVisits((visRes.data as any) ?? []);
      setAppointments((apptRes.data as any) ?? []);
      setLeads((leadRes.data as any) ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [open, toast]);

  const selectedVisitLabel = useMemo(() => {
    const v = visits.find((x) => x.id === visitId);
    if (!v) return "";
    const appt = appointmentById.get(v.appointment_id);
    const lead = appt ? leadById.get(appt.submission_id) : null;
    const leadName = lead ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""}` : v.appointment_id;
    const when = appt ? new Date(appt.scheduled_at).toLocaleString("es-MX") : "";
    return `${leadName}${when ? ` · Cita: ${when}` : ""}`;
  }, [appointmentById, leadById, visitId, visits]);

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      const paidAtIso = anticipoPaidLocal ? new Date(anticipoPaidLocal).toISOString() : null;
      const amountNum = anticipoAmount.trim() ? Number(anticipoAmount) : null;

      const input = createClosingSchema.parse({
        visit_id: visitId,
        anticipo_amount: amountNum,
        anticipo_currency: anticipoCurrency,
        anticipo_paid_at: paidAtIso,
        notes: notes || null,
      });

      const { error } = await mockDb.createClosing({
        visit_id: input.visit_id,
        anticipo_amount: input.anticipo_amount,
        anticipo_currency: input.anticipo_currency,
        anticipo_paid_at: input.anticipo_paid_at,
        notes: input.notes,
        status: "en_proceso",
        escritura_status: "sin_iniciar",
        lost_reason: null,
      } as any);
      if (error) throw error;

      toast({ title: "Cierre creado" });
      setOpen(false);
      onCreated();
    } catch (e: any) {
      const message =
        e instanceof z.ZodError
          ? e.issues?.[0]?.message || "Datos inválidos"
          : e?.message || "No se pudo crear el cierre.";
      toast({ variant: "destructive", title: "Error", description: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Crear cierre</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Nuevo cierre</DialogTitle>
          <DialogDescription>Se liga a una visita (obligatoria).</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Visita</p>
            <Select value={visitId} onValueChange={setVisitId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una visita" />
              </SelectTrigger>
              <SelectContent>
                {visits.map((v) => {
                  const appt = appointmentById.get(v.appointment_id);
                  const lead = appt ? leadById.get(appt.submission_id) : null;
                  const leadLabel = lead
                    ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""} · ${lead.phone} · ${lead.form_source}`
                    : v.appointment_id;
                  const when = appt ? new Date(appt.scheduled_at).toLocaleString("es-MX") : "";
                  return (
                    <SelectItem key={v.id} value={v.id}>
                      {leadLabel}{when ? ` · ${when}` : ""}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            {selectedVisitLabel ? <p className="text-xs text-muted-foreground">{selectedVisitLabel}</p> : null}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Anticipo (opcional)</p>
              <Input
                type="number"
                inputMode="decimal"
                value={anticipoAmount}
                onChange={(e) => setAnticipoAmount(e.target.value)}
                placeholder="0"
                min={0}
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Moneda</p>
              <Input value={anticipoCurrency} onChange={(e) => setAnticipoCurrency(e.target.value)} placeholder="MXN" />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Fecha anticipo (opcional)</p>
              <Input
                type="datetime-local"
                value={anticipoPaidLocal}
                onChange={(e) => setAnticipoPaidLocal(e.target.value)}
                placeholder={toLocalDatetimeInputValue(new Date())}
              />
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Notas (opcional)</p>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="min-h-24" />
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
