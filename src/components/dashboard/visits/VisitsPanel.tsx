import { useEffect, useMemo, useState } from "react";
import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import VisitCreateDialog from "./VisitCreateDialog";
import { VisitStatus, visitStatusLabels } from "./visitSchema";

type VisitRow = {
  id: string;
  appointment_id: string;
  status: VisitStatus;
  responsible: string;
  notes: string | null;
  next_action_at: string | null;
  next_action_note: string | null;
  created_at: string;
  updated_at: string;
};

type AppointmentLite = {
  id: string;
  submission_id: string;
  campaign_id: string | null;
  scheduled_at: string;
};

type LeadLite = { id: string; name: string; last_name: string | null; phone: string; form_source: string };
type CampaignLite = { id: string; name: string };

const columns: VisitStatus[] = ["agendada", "realizada", "seguimiento", "cerrada"];

function toLocalDatetimeInputValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default function VisitsPanel() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<VisitRow[]>([]);
  const [appointments, setAppointments] = useState<AppointmentLite[]>([]);
  const [leads, setLeads] = useState<LeadLite[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignLite[]>([]);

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

  const campaignById = useMemo(() => {
    const map = new Map<string, CampaignLite>();
    campaigns.forEach((c) => map.set(c.id, c));
    return map;
  }, [campaigns]);

  const fetchAll = async () => {
    setIsLoading(true);
    try {
      const [visRes, apptRes, leadRes, campRes] = await Promise.all([
        mockDb.getVisits(),
        mockDb.getAppointments(),
        mockDb.getLeads(),
        mockDb.getCampaigns(),
      ]);

      if (visRes.error) throw visRes.error;
      if (apptRes.error) throw apptRes.error;
      if (leadRes.error) throw leadRes.error;
      if (campRes.error) throw campRes.error;

      setItems((visRes.data as any) ?? []);
      setAppointments((apptRes.data as any) ?? []);
      setLeads((leadRes.data as any) ?? []);
      setCampaigns((campRes.data as any) ?? []);
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudieron cargar las visitas." });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateVisit = async (v: VisitRow, patch: Partial<VisitRow>) => {
    try {
      const { error } = await mockDb.updateVisit(v.id, {
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.responsible !== undefined ? { responsible: patch.responsible } : {}),
        ...(patch.notes !== undefined ? { notes: patch.notes } : {}),
        ...(patch.next_action_at !== undefined ? { next_action_at: patch.next_action_at } : {}),
        ...(patch.next_action_note !== undefined ? { next_action_note: patch.next_action_note } : {}),
      } as any);
      if (error) throw error;

      setItems((prev) => prev.map((x) => (x.id === v.id ? { ...x, ...patch } : x)));
      toast({ title: "Visita actualizada" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo actualizar la visita." });
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<VisitStatus, VisitRow[]>();
    columns.forEach((c) => map.set(c, []));
    items.forEach((v) => {
      if (!map.has(v.status)) map.set(v.status, []);
      map.get(v.status)!.push(v);
    });
    return map;
  }, [items]);

  if (isLoading) return <p className="text-muted-foreground">Cargando visitas…</p>;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Visitas</h2>
          <p className="text-muted-foreground">Pipeline por lead, ligado a cita, con próxima acción.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={fetchAll} disabled={isLoading}>
            Actualizar
          </Button>
          <VisitCreateDialog onCreated={fetchAll} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
        {columns.map((col) => {
          const list = grouped.get(col) ?? [];
          return (
            <div key={col} className="space-y-3">
              <div className="rounded-xl border bg-card p-3">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-foreground">{visitStatusLabels[col]}</p>
                  <Badge variant="secondary">{list.length}</Badge>
                </div>
              </div>

              <div className="space-y-3">
                {list.map((v) => {
                  const appt = appointmentById.get(v.appointment_id);
                  const lead = appt ? leadById.get(appt.submission_id) : null;
                  const campaign = appt?.campaign_id ? campaignById.get(appt.campaign_id) : null;
                  const leadName = lead ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""}` : v.appointment_id;

                  const nextActionLocal = v.next_action_at
                    ? toLocalDatetimeInputValue(new Date(v.next_action_at))
                    : "";

                  return (
                    <Card key={v.id} className="p-4 space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{leadName}</p>
                          {lead ? (
                            <p className="text-xs text-muted-foreground truncate">
                              {lead.phone} · {lead.form_source}
                            </p>
                          ) : null}
                          {campaign ? (
                            <p className="text-xs text-muted-foreground truncate">Campaña: {campaign.name}</p>
                          ) : null}
                          {appt ? (
                            <p className="text-xs text-muted-foreground truncate">
                              Cita: {new Date(appt.scheduled_at).toLocaleString("es-MX")}
                            </p>
                          ) : null}
                        </div>
                        <Badge variant="secondary">{visitStatusLabels[v.status]}</Badge>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Estado</p>
                            <Select
                              value={v.status}
                              onValueChange={(s) => updateVisit(v, { status: s as VisitStatus })}
                            >
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {columns.map((s) => (
                                  <SelectItem key={s} value={s}>
                                    {visitStatusLabels[s]}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-1">
                            <p className="text-xs text-muted-foreground">Responsable</p>
                            <Input value={v.responsible} onChange={(e) => updateVisit(v, { responsible: e.target.value })} />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Próxima acción</p>
                          <Input
                            type="datetime-local"
                            value={nextActionLocal}
                            onChange={(e) =>
                              updateVisit(v, { next_action_at: e.target.value ? new Date(e.target.value).toISOString() : null })
                            }
                          />
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Nota próxima acción</p>
                          <Input
                            value={v.next_action_note ?? ""}
                            onChange={(e) => updateVisit(v, { next_action_note: e.target.value || null })}
                          />
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Notas</p>
                          <Textarea
                            value={v.notes ?? ""}
                            onChange={(e) => updateVisit(v, { notes: e.target.value || null })}
                            className="min-h-20"
                          />
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
