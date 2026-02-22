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

import { createVisitSchema } from "./visitSchema";

type AppointmentOption = {
  id: string;
  submission_id: string;
  scheduled_at: string;
  responsible: string;
};

type LeadLite = { id: string; name: string; last_name: string | null; phone: string; form_source: string };

function toLocalDatetimeInputValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default function VisitCreateDialog({ onCreated }: { onCreated: () => void }) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [appointments, setAppointments] = useState<AppointmentOption[]>([]);
  const [leads, setLeads] = useState<LeadLite[]>([]);

  const [appointmentId, setAppointmentId] = useState<string>("");
  const [responsible, setResponsible] = useState<string>("Fabricio");
  const [notes, setNotes] = useState<string>("");
  const [nextActionLocal, setNextActionLocal] = useState<string>("");
  const [nextActionNote, setNextActionNote] = useState<string>("");

  const leadById = useMemo(() => {
    const map = new Map<string, LeadLite>();
    leads.forEach((l) => map.set(l.id, l));
    return map;
  }, [leads]);

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    (async () => {
      const [{ data: apptData, error: apptError }, { data: leadData, error: leadError }] =
        await Promise.all([
          mockDb.getAppointments(),
          mockDb.getLeads(),
        ]);
      if (cancelled) return;
      if (apptError) {
        toast({ variant: "destructive", title: "Error", description: apptError.message });
        return;
      }
      if (leadError) {
        toast({ variant: "destructive", title: "Error", description: leadError.message });
        return;
      }
      setAppointments((apptData as any) ?? []);
      setLeads((leadData as any) ?? []);
    })();
    return () => {
      cancelled = true;
    };
  }, [open, toast]);

  const selectedAppointmentLabel = useMemo(() => {
    const a = appointments.find((x) => x.id === appointmentId);
    if (!a) return "";
    const lead = leadById.get(a.submission_id);
    const leadName = lead ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""}` : a.submission_id;
    return `${leadName} · ${new Date(a.scheduled_at).toLocaleString("es-MX")}`;
  }, [appointmentId, appointments, leadById]);

  const onSubmit = async () => {
    setIsLoading(true);
    try {
      const nextActionAt = nextActionLocal ? new Date(nextActionLocal).toISOString() : null;
      const input = createVisitSchema.parse({
        appointment_id: appointmentId,
        responsible,
        notes: notes || null,
        next_action_at: nextActionAt,
        next_action_note: nextActionNote || null,
      });

      const { error } = await mockDb.createVisit({
        appointment_id: input.appointment_id,
        responsible: input.responsible,
        notes: input.notes,
        next_action_at: input.next_action_at,
        next_action_note: input.next_action_note,
        status: "agendada",
      } as any);
      if (error) throw error;

      toast({ title: "Visita creada" });
      setOpen(false);
      onCreated();
    } catch (e: any) {
      const message =
        e instanceof z.ZodError
          ? e.issues?.[0]?.message || "Datos inválidos"
          : e?.message || "No se pudo crear la visita.";
      toast({ variant: "destructive", title: "Error", description: message });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Crear visita</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Nueva visita</DialogTitle>
          <DialogDescription>La visita se liga a una cita (obligatoria).</DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Cita</p>
            <Select value={appointmentId} onValueChange={setAppointmentId}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una cita" />
              </SelectTrigger>
              <SelectContent>
                {appointments.map((a) => {
                  const lead = leadById.get(a.submission_id);
                  const label = lead
                    ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""} · ${lead.phone} · ${lead.form_source}`
                    : a.submission_id;
                  return (
                    <SelectItem key={a.id} value={a.id}>
                      {label} · {new Date(a.scheduled_at).toLocaleString("es-MX")}
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
            {selectedAppointmentLabel ? <p className="text-xs text-muted-foreground">{selectedAppointmentLabel}</p> : null}
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Responsable</p>
            <Input value={responsible} onChange={(e) => setResponsible(e.target.value)} placeholder="Fabricio" />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium text-foreground">Notas (opcional)</p>
            <Textarea value={notes} onChange={(e) => setNotes(e.target.value)} className="min-h-24" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Próxima acción (opcional)</p>
              <Input
                type="datetime-local"
                value={nextActionLocal}
                onChange={(e) => setNextActionLocal(e.target.value)}
                placeholder={toLocalDatetimeInputValue(new Date())}
              />
            </div>
            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground">Nota próxima acción (opcional)</p>
              <Input value={nextActionNote} onChange={(e) => setNextActionNote(e.target.value)} />
            </div>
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
