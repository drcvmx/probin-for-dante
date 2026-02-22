import { useEffect, useMemo, useState } from "react";
import { addDays, format, startOfWeek } from "date-fns";
import { es } from "date-fns/locale";

import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import AppointmentCreateDialog from "./AppointmentCreateDialog";
import { AppointmentStatus, appointmentStatusLabels } from "./appointmentSchema";

type AppointmentRow = {
  id: string;
  submission_id: string;
  campaign_id: string | null;
  scheduled_at: string;
  duration_min: number;
  status: AppointmentStatus;
  responsible: string;
  notes: string | null;
};

type LeadLite = {
  id: string;
  name: string;
  last_name: string | null;
  phone: string;
  form_source: string;
};

type CampaignLite = { id: string; name: string };

const statusOptions: AppointmentStatus[] = ["pendiente", "confirmada", "reprogramada", "no_show"];

function toLocalDatetimeInputValue(date: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(
    date.getHours(),
  )}:${pad(date.getMinutes())}`;
}

export default function AppointmentsPanel() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<AppointmentRow[]>([]);
  const [leads, setLeads] = useState<LeadLite[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignLite[]>([]);

  const [weekStart, setWeekStart] = useState(() => startOfWeek(new Date(), { weekStartsOn: 1 }));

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

  const fetchWeek = async (start: Date) => {
    setIsLoading(true);
    try {
      const endExclusive = addDays(start, 7);
      const [{ data: allAppts, error: apptError }, { data: leadsData, error: leadsError }, { data: campData, error: campError }] =
        await Promise.all([
          mockDb.getAppointments(),
          mockDb.getLeads(),
          mockDb.getCampaigns(),
        ]);

      if (apptError) throw apptError;
      if (leadsError) throw leadsError;
      if (campError) throw campError;

      const appts = allAppts?.filter((a: any) => {
        const d = new Date(a.scheduled_at);
        return d >= start && d < endExclusive;
      });

      setItems((appts as any) ?? []);
      setLeads((leadsData as any) ?? []);
      setCampaigns((campData as any) ?? []);
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudieron cargar las citas." });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeek(weekStart);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [weekStart]);

  const updateAppointment = async (
    a: AppointmentRow,
    patch: Partial<Pick<AppointmentRow, "status" | "scheduled_at" | "responsible" | "notes" | "duration_min">>,
  ) => {
    try {
      const { error } = await mockDb.updateAppointment(a.id, patch as any);
      if (error) throw error;

      setItems((prev) => prev.map((x) => (x.id === a.id ? { ...x, ...patch } : x)));
      toast({ title: "Cita actualizada" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo actualizar la cita." });
    }
  };

  const days = useMemo(() => Array.from({ length: 7 }, (_, i) => addDays(weekStart, i)), [weekStart]);

  const appointmentsByDay = useMemo(() => {
    const key = (d: Date) => format(d, "yyyy-MM-dd");
    const map = new Map<string, AppointmentRow[]>();
    days.forEach((d) => map.set(key(d), []));

    items.forEach((a) => {
      const dayKey = key(new Date(a.scheduled_at));
      if (!map.has(dayKey)) map.set(dayKey, []);
      map.get(dayKey)!.push(a);
    });
    return map;
  }, [days, items]);

  const headerRange = useMemo(() => {
    const startLabel = format(weekStart, "d MMM", { locale: es });
    const endLabel = format(addDays(weekStart, 6), "d MMM", { locale: es });
    return `${startLabel} – ${endLabel}`;
  }, [weekStart]);

  const content = useMemo(() => {
    if (isLoading) return <p className="text-muted-foreground">Cargando agenda…</p>;

    return (
      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        {days.map((d) => {
          const dayKey = format(d, "yyyy-MM-dd");
          const list = appointmentsByDay.get(dayKey) ?? [];
          return (
            <div key={dayKey} className="space-y-3">
              <div className="rounded-xl border bg-card p-3">
                <p className="text-sm font-semibold text-foreground">{format(d, "EEE d", { locale: es })}</p>
                <p className="text-xs text-muted-foreground">{list.length} citas</p>
              </div>

              {list.length === 0 ? (
                <p className="text-xs text-muted-foreground px-1">Sin citas</p>
              ) : (
                <div className="space-y-3">
                  {list.map((a) => {
                    const lead = leadById.get(a.submission_id);
                    const campaign = a.campaign_id ? campaignById.get(a.campaign_id) : null;
                    const localValue = toLocalDatetimeInputValue(new Date(a.scheduled_at));

                    return (
                      <Card key={a.id} className="p-3 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-foreground truncate">
                              {lead
                                ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""}`
                                : a.submission_id}
                            </p>
                            <p className="text-xs text-muted-foreground truncate">
                              {lead ? `${lead.phone} · ${lead.form_source}` : ""}
                            </p>
                            {campaign ? (
                              <p className="text-xs text-muted-foreground truncate">Campaña: {campaign.name}</p>
                            ) : null}
                          </div>
                          <Badge variant="secondary">{appointmentStatusLabels[a.status]}</Badge>
                        </div>

                        <div className="grid grid-cols-1 gap-2">
                          <div className="grid grid-cols-1 gap-2">
                            <p className="text-xs text-muted-foreground">Reprogramar</p>
                            <Input
                              type="datetime-local"
                              value={localValue}
                              onChange={(e) =>
                                updateAppointment(a, {
                                  scheduled_at: new Date(e.target.value).toISOString(),
                                  status: "reprogramada",
                                })
                              }
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">Estado</p>
                              <Select
                                value={a.status}
                                onValueChange={(v) => updateAppointment(a, { status: v as AppointmentStatus })}
                              >
                                <SelectTrigger>
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  {statusOptions.map((s) => (
                                    <SelectItem key={s} value={s}>
                                      {appointmentStatusLabels[s]}
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-1">
                              <p className="text-xs text-muted-foreground">Responsable</p>
                              <Input
                                value={a.responsible}
                                onChange={(e) => updateAppointment(a, { responsible: e.target.value })}
                              />
                            </div>
                          </div>
                        </div>

                        {a.notes ? <p className="text-xs text-muted-foreground">{a.notes}</p> : null}
                      </Card>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  }, [appointmentsByDay, campaignById, days, isLoading, leadById, items]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Citas</h2>
          <p className="text-muted-foreground">Agenda semanal con estados y responsable (texto libre).</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={() => setWeekStart((d) => addDays(d, -7))}>
            Semana anterior
          </Button>
          <Button variant="outline" onClick={() => setWeekStart(startOfWeek(new Date(), { weekStartsOn: 1 }))}>
            Hoy
          </Button>
          <Button variant="outline" onClick={() => setWeekStart((d) => addDays(d, 7))}>
            Semana siguiente
          </Button>
          <Button variant="outline" onClick={() => fetchWeek(weekStart)} disabled={isLoading}>
            Actualizar
          </Button>
          <AppointmentCreateDialog onCreated={() => fetchWeek(weekStart)} />
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <p className="text-sm text-muted-foreground">Semana: {headerRange}</p>
      </div>

      {content}
    </section>
  );
}
