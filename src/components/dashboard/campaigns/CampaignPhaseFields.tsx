import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Props = {
  title: string;
  plannedDate: string;
  onPlannedDateChange: (v: string) => void;
  adSets: string;
  onAdSetsChange: (v: string) => void;
  extraLabel?: string;
  extraValue?: string;
  onExtraValueChange?: (v: string) => void;
  extraPlaceholder?: string;
};

export default function CampaignPhaseFields({
  title,
  plannedDate,
  onPlannedDateChange,
  adSets,
  onAdSetsChange,
  extraLabel,
  extraValue,
  onExtraValueChange,
  extraPlaceholder,
}: Props) {
  return (
    <div className="rounded-xl border bg-card p-4 space-y-4">
      <div className="space-y-1">
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        <p className="text-xs text-muted-foreground">Configura lo planeado (y se medirá días corriendo cuando se inicie).</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label>Fecha prevista</Label>
          <Input type="date" value={plannedDate} onChange={(e) => onPlannedDateChange(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label>Sets de anuncios</Label>
          <Input
            value={adSets}
            onChange={(e) => onAdSetsChange(e.target.value)}
            placeholder="Ej: Prospecting 1, LAL 1%, Broad"
          />
        </div>
      </div>

      {extraLabel ? (
        <div className="space-y-2">
          <Label>{extraLabel}</Label>
          <Textarea
            value={extraValue ?? ""}
            onChange={(e) => onExtraValueChange?.(e.target.value)}
            placeholder={extraPlaceholder}
            className="min-h-20"
          />
        </div>
      ) : null}
    </div>
  );
}
