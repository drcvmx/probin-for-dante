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

import ClosingCreateDialog from "./ClosingCreateDialog";
import ClosingChecklist from "./ClosingChecklist";
import ClosingDocuments from "./ClosingDocuments";
import {
  ClosingStatus,
  EscrituraStatus,
  closingStatusLabels,
  escrituraStatusLabels,
} from "./closingSchema";

type ClosingRow = {
  id: string;
  visit_id: string;
  status: ClosingStatus;
  escritura_status: EscrituraStatus;
  lost_reason: string | null;
  anticipo_amount: number | null;
  anticipo_currency: string;
  anticipo_paid_at: string | null;
  notes: string | null;
  updated_at: string;
};

type VisitLite = { id: string; appointment_id: string };
type AppointmentLite = { id: string; submission_id: string; campaign_id: string | null; scheduled_at: string };
type LeadLite = { id: string; name: string; last_name: string | null; phone: string; form_source: string };
type CampaignLite = { id: string; name: string };

const columns: ClosingStatus[] = ["en_proceso", "ganado", "perdido"];
const escrituraOptions: EscrituraStatus[] = ["sin_iniciar", "en_proceso", "firmada", "inscrita"];

export default function ClosingsPanel() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<ClosingRow[]>([]);
  const [visits, setVisits] = useState<VisitLite[]>([]);
  const [appointments, setAppointments] = useState<AppointmentLite[]>([]);
  const [leads, setLeads] = useState<LeadLite[]>([]);
  const [campaigns, setCampaigns] = useState<CampaignLite[]>([]);

  const visitById = useMemo(() => {
    const map = new Map<string, VisitLite>();
    visits.forEach((v) => map.set(v.id, v));
    return map;
  }, [visits]);

  const apptById = useMemo(() => {
    const map = new Map<string, AppointmentLite>();
    appointments.forEach((a) => map.set(a.id, a));
    return map;
  }, [appointments]);

  const leadById = useMemo(() => {
    const map = new Map<string, LeadLite>();
    leads.forEach((l) => map.set(l.id, l));
    return map;
  }, [leads]);

  const campById = useMemo(() => {
    const map = new Map<string, CampaignLite>();
    campaigns.forEach((c) => map.set(c.id, c));
    return map;
  }, [campaigns]);

  const fetchAll = async () => {
    setIsLoading(true);
    try {
      const [cRes, vRes, aRes, lRes, campRes] = await Promise.all([
        mockDb.getClosings(),
        mockDb.getVisits(),
        mockDb.getAppointments(),
        mockDb.getLeads(),
        mockDb.getCampaigns(),
      ]);
      if (cRes.error) throw cRes.error;
      if (vRes.error) throw vRes.error;
      if (aRes.error) throw aRes.error;
      if (lRes.error) throw lRes.error;
      if (campRes.error) throw campRes.error;
      setItems((cRes.data as any) ?? []);
      setVisits((vRes.data as any) ?? []);
      setAppointments((aRes.data as any) ?? []);
      setLeads((lRes.data as any) ?? []);
      setCampaigns((campRes.data as any) ?? []);
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudieron cargar los cierres." });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateClosing = async (c: ClosingRow, patch: Partial<ClosingRow>) => {
    try {
      const { error } = await mockDb.updateClosing(c.id, {
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.escritura_status ? { escritura_status: patch.escritura_status } : {}),
        ...(patch.lost_reason !== undefined ? { lost_reason: patch.lost_reason } : {}),
        ...(patch.anticipo_amount !== undefined ? { anticipo_amount: patch.anticipo_amount } : {}),
        ...(patch.anticipo_currency !== undefined ? { anticipo_currency: patch.anticipo_currency } : {}),
        ...(patch.anticipo_paid_at !== undefined ? { anticipo_paid_at: patch.anticipo_paid_at } : {}),
        ...(patch.notes !== undefined ? { notes: patch.notes } : {}),
      } as any);
      if (error) throw error;
      setItems((prev) => prev.map((x) => (x.id === c.id ? { ...x, ...patch } : x)));
      toast({ title: "Cierre actualizado" });
    } catch (e: any) {
      toast({ variant: "destructive", title: "Error", description: e?.message || "No se pudo actualizar." });
    }
  };

  const grouped = useMemo(() => {
    const map = new Map<ClosingStatus, ClosingRow[]>();
    columns.forEach((s) => map.set(s, []));
    items.forEach((c) => {
      if (!map.has(c.status)) map.set(c.status, []);
      map.get(c.status)!.push(c);
    });
    return map;
  }, [items]);

  if (isLoading) return <p className="text-muted-foreground">Cargando cierres…</p>;

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Cierres</h2>
          <p className="text-muted-foreground">Anticipo, checklist legal, documentos y estatus de escritura.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={fetchAll} disabled={isLoading}>
            Actualizar
          </Button>
          <ClosingCreateDialog onCreated={fetchAll} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {columns.map((col) => {
          const list = grouped.get(col) ?? [];
          return (
            <div key={col} className="space-y-3">
              <div className="rounded-xl border bg-card p-3 flex items-center justify-between">
                <p className="text-sm font-semibold text-foreground">{closingStatusLabels[col]}</p>
                <Badge variant="secondary">{list.length}</Badge>
              </div>

              <div className="space-y-3">
                {list.map((c) => {
                  const v = visitById.get(c.visit_id);
                  const appt = v ? apptById.get(v.appointment_id) : null;
                  const lead = appt ? leadById.get(appt.submission_id) : null;
                  const camp = appt?.campaign_id ? campById.get(appt.campaign_id) : null;
                  const leadName = lead ? `${lead.name}${lead.last_name ? ` ${lead.last_name}` : ""}` : c.visit_id;

                  return (
                    <Card key={c.id} className="p-4 space-y-4">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground truncate">{leadName}</p>
                          {lead ? <p className="text-xs text-muted-foreground truncate">{lead.phone} · {lead.form_source}</p> : null}
                          {camp ? <p className="text-xs text-muted-foreground truncate">Campaña: {camp.name}</p> : null}
                          {appt ? <p className="text-xs text-muted-foreground truncate">Visita ligada a cita: {new Date(appt.scheduled_at).toLocaleString("es-MX")}</p> : null}
                        </div>
                        <div className="flex flex-col items-end gap-2">
                          <Badge variant="secondary">{closingStatusLabels[c.status]}</Badge>
                          <Badge variant="secondary">Escritura: {escrituraStatusLabels[c.escritura_status]}</Badge>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Estatus cierre</p>
                          <Select value={c.status} onValueChange={(v2) => updateClosing(c, { status: v2 as ClosingStatus })}>
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {columns.map((s) => (
                                <SelectItem key={s} value={s}>{closingStatusLabels[s]}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Estatus escritura</p>
                          <Select
                            value={c.escritura_status}
                            onValueChange={(v2) => updateClosing(c, { escritura_status: v2 as EscrituraStatus })}
                          >
                            <SelectTrigger><SelectValue /></SelectTrigger>
                            <SelectContent>
                              {escrituraOptions.map((s) => (
                                <SelectItem key={s} value={s}>{escrituraStatusLabels[s]}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {c.status === "perdido" ? (
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Motivo perdido</p>
                          <Input
                            value={c.lost_reason ?? ""}
                            onChange={(e) => updateClosing(c, { lost_reason: e.target.value || null })}
                            placeholder="Ej. Precio, crédito, se fue con competencia"
                          />
                        </div>
                      ) : null}

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Anticipo</p>
                          <Input
                            type="number"
                            inputMode="decimal"
                            value={c.anticipo_amount ?? ""}
                            onChange={(e) => updateClosing(c, { anticipo_amount: e.target.value ? Number(e.target.value) : null })}
                          />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Moneda</p>
                          <Input value={c.anticipo_currency} onChange={(e) => updateClosing(c, { anticipo_currency: e.target.value })} />
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs text-muted-foreground">Fecha anticipo</p>
                          <Input
                            type="datetime-local"
                            value={c.anticipo_paid_at ? new Date(c.anticipo_paid_at).toISOString().slice(0, 16) : ""}
                            onChange={(e) => updateClosing(c, { anticipo_paid_at: e.target.value ? new Date(e.target.value).toISOString() : null })}
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <p className="text-xs text-muted-foreground">Notas</p>
                        <Textarea value={c.notes ?? ""} onChange={(e) => updateClosing(c, { notes: e.target.value || null })} className="min-h-20" />
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">Checklist legal</p>
                        <ClosingChecklist closingId={c.id} />
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-semibold text-foreground">Documentos</p>
                        <ClosingDocuments closingId={c.id} />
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
