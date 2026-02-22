import { useEffect, useState } from "react";


import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";

import {
  CampaignPhase,
  CampaignStatus,
  campaignPhaseLabels,
  campaignStatusLabels,
} from "./campaignSchema";

type CampaignEventRow = {
  id: string;
  event_type: string;
  prev_status: CampaignStatus | null;
  next_status: CampaignStatus | null;
  prev_phase: CampaignPhase | null;
  next_phase: CampaignPhase | null;
  note: string | null;
  created_at: string;
};

export default function CampaignTimeline({ campaignId }: { campaignId: string }) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [events, setEvents] = useState<CampaignEventRow[]>([]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      const data: any[] = [];
      const error = null;
      await new Promise((r) => setTimeout(r, 200));
      if (!cancelled) {
        if (error) {
          toast({ variant: "destructive", title: "Error", description: error.message });
        }
        setEvents((data as any) ?? []);
        setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [campaignId, toast]);

  if (isLoading) return <p className="text-sm text-muted-foreground">Cargando timeline…</p>;
  if (events.length === 0) return <p className="text-sm text-muted-foreground">Sin eventos aún.</p>;

  return (
    <div className="space-y-3">
      {events.map((ev) => (
        <div key={ev.id} className="rounded-lg border bg-card p-3">
          <div className="flex flex-wrap items-center gap-2 justify-between">
            <p className="text-sm font-medium text-foreground">{ev.event_type}</p>
            <p className="text-xs text-muted-foreground">
              {new Date(ev.created_at).toLocaleString("es-MX", {
                year: "numeric",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          <div className="mt-2 flex flex-wrap gap-2">
            {ev.next_phase ? (
              <Badge variant="secondary">Fase: {campaignPhaseLabels[ev.next_phase]}</Badge>
            ) : null}
            {ev.next_status ? (
              <Badge variant="secondary">Estado: {campaignStatusLabels[ev.next_status]}</Badge>
            ) : null}
          </div>

          {ev.note ? <p className="mt-2 text-sm text-muted-foreground">{ev.note}</p> : null}
        </div>
      ))}
    </div>
  );
}
