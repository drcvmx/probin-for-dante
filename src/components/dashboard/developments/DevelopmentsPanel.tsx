import { useEffect, useMemo, useState } from "react";
import { mockDb } from "@/lib/mockDb";
import { useToast } from "@/hooks/use-toast";
import DevelopmentCreateDialog from "./DevelopmentCreateDialog";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ProbinCard from "@/components/dashboard/ui/ProbinCard";

type VisibilityMap = Record<string, boolean>;

type DevelopmentStatus =
  | "registrado"
  | "material_recibido"
  | "listo_para_campana"
  | "en_campana"
  | "pausado"
  | "cerrado";

type DevelopmentRow = {
  id: string;
  slug: string;
  name: string;
  agreement_partner: string;
  commission_pct: number;
  location_colony: string;
  location_municipality: string;
  stage: string;
  price_range: string | null;
  status: DevelopmentStatus;
  created_at: string;
  updated_at: string;
};

const statusLabels: Record<string, string> = {
  registrado: "Registrado",
  material_recibido: "Material recibido",
  listo_para_campana: "Listo para campaña",
  en_campana: "En campaña",
  pausado: "Pausado",
  cerrado: "Cerrado",
};

const stageLabels: Record<string, string> = {
  preventa: "Preventa",
  entrega_inmediata: "Entrega inmediata",
  oferta: "Oferta",
  otro: "Otro",
};

export default function DevelopmentsPanel() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [items, setItems] = useState<DevelopmentRow[]>([]);
  const [visibilityMap, setVisibilityMap] = useState<VisibilityMap>({});

  const fetchAll = async () => {
    setIsLoading(true);
    try {
      const [devRes, visRes] = await Promise.all([
        mockDb.getDevelopments(),
        mockDb.getProjectVisibility(),
      ]);

      if (devRes.error) throw devRes.error;
      if (visRes.error) throw visRes.error;

      setItems((devRes.data as any) ?? []);

      const next: VisibilityMap = {};
      for (const row of visRes.data ?? []) {
        next[row.slug] = Boolean(row.is_visible);
      }
      setVisibilityMap(next);
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: e?.message || "No se pudieron cargar los desarrollos.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (id: string, status: DevelopmentStatus) => {
    try {
      const {
        data: { session },
      } = await mockDb.getSession();

      const { error } = await mockDb.updateDevelopment(id, { status } as any);

      if (error) throw error;
      setItems((prev) => prev.map((x) => (x.id === id ? { ...x, status } : x)));
      toast({ title: "Estado actualizado" });
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: e?.message || "No se pudo actualizar el estado.",
      });
    }
  };

  const setProjectVisible = async (slug: string, isVisible: boolean) => {
    // Optimistic update
    setVisibilityMap((prev) => ({ ...prev, [slug]: isVisible }));

    try {
      const {
        data: { session },
      } = await mockDb.getSession();

      const { error } = await mockDb.upsertProjectVisibility(slug, isVisible);

      if (error) throw error;

      toast({
        title: isVisible ? "Proyecto visible" : "Proyecto oculto",
        description: isVisible
          ? "Ya se muestra en el sitio (menú y páginas)."
          : "Se ocultó del sitio (menú y páginas).",
      });
    } catch (e: any) {
      // Revert on error
      setVisibilityMap((prev) => {
        const copy = { ...prev };
        copy[slug] = !isVisible;
        return copy;
      });

      toast({
        variant: "destructive",
        title: "No se pudo cambiar la visibilidad",
        description: e?.message || "Intenta de nuevo.",
      });
    }
  };

  const content = useMemo(() => {
    if (isLoading) {
      return <p className="text-muted-foreground">Cargando desarrollos…</p>;
    }
    if (items.length === 0) {
      return <p className="text-muted-foreground">Aún no hay desarrollos registrados.</p>;
    }

    return (
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((d) => (
          // Default visible when no row exists
          // If explicitly set to false -> hidden
          <ProbinCard
            key={d.id}
            eyebrow={d.slug}
            title={d.name}
            right={<Badge variant="secondary">{statusLabels[d.status] ?? d.status}</Badge>}
            className="hover:-translate-y-0.5"
          >

            <div className="flex items-center justify-between gap-3 pb-3 border-b">
              <div className="min-w-0">
                <Label className="text-sm">Visible en sitio</Label>
                <p className="text-xs text-muted-foreground">
                  Aparece en el menú y la página del proyecto.
                </p>
              </div>
              <Switch
                checked={visibilityMap[d.slug] !== false}
                onCheckedChange={(checked) => setProjectVisible(d.slug, checked)}
                aria-label={`Cambiar visibilidad de ${d.name}`}
              />
            </div>

            <div className="text-sm text-muted-foreground space-y-1">
              <p>
                <span className="text-foreground/80">Convenio:</span> {d.agreement_partner}
              </p>
              <p>
                <span className="text-foreground/80">Comisión:</span> {Number(d.commission_pct).toFixed(2)}%
              </p>
              <p>
                <span className="text-foreground/80">Ubicación:</span> {d.location_colony} / {d.location_municipality}
              </p>
              <p>
                <span className="text-foreground/80">Etapa:</span> {stageLabels[d.stage] ?? d.stage}
              </p>
              {d.price_range ? (
                <p>
                  <span className="text-foreground/80">Precio:</span> {d.price_range}
                </p>
              ) : null}
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs text-muted-foreground">Cambiar estado</p>
              <Select
                value={d.status}
                onValueChange={(v) => updateStatus(d.id, v as DevelopmentStatus)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="registrado">Registrado</SelectItem>
                  <SelectItem value="material_recibido">Material recibido</SelectItem>
                  <SelectItem value="listo_para_campana">Listo para campaña</SelectItem>
                  <SelectItem value="en_campana">En campaña</SelectItem>
                  <SelectItem value="pausado">Pausado</SelectItem>
                  <SelectItem value="cerrado">Cerrado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </ProbinCard>
        ))}
      </div>
    );
  }, [isLoading, items]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-2xl font-semibold text-foreground">Desarrollos</h2>
          <p className="text-muted-foreground">Alta, materiales y estados internos.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={fetchAll} disabled={isLoading}>
            Actualizar
          </Button>
          <DevelopmentCreateDialog onCreated={fetchAll} />
        </div>
      </div>

      {content}
    </section>
  );
}
