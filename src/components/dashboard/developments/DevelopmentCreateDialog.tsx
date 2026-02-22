import { useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useToast } from "@/hooks/use-toast";
import { mockDb } from "@/lib/mockDb";
import {
  createDevelopmentSchema,
  CreateDevelopmentValues,
  slugify,
} from "./developmentSchema";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import FileUploadField from "@/components/dashboard/ui/FileUploadField";

type Props = {
  onCreated: () => void;
};

export default function DevelopmentCreateDialog({ onCreated }: Props) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [photos, setPhotos] = useState<File[]>([]);
  const [brochure, setBrochure] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<CreateDevelopmentValues>({
    resolver: zodResolver(createDevelopmentSchema),
    defaultValues: {
      name: "",
      agreement_partner: "",
      commission_pct: 0,
      location_colony: "",
      location_municipality: "",
      stage: "otro",
      price_range: "",
    },
  });

  const photoError = useMemo(() => {
    if (photos.length === 0) return "";
    if (photos.length < 6) return "Mínimo 6 fotos";
    if (photos.length > 10) return "Máximo 10 fotos";
    return "";
  }, [photos.length]);

  const uploadFile = async (args: {
    developmentId: string;
    kind: "foto" | "brochure";
    file: File;
    order?: number;
  }) => {
    // Mock simulation
    await new Promise(r => setTimeout(r, 300));
  };

  const onSubmit = async (values: CreateDevelopmentValues) => {
    if (photos.length < 6 || photos.length > 10) {
      toast({
        variant: "destructive",
        title: "Fotos requeridas",
        description: "Sube entre 6 y 10 fotos.",
      });
      return;
    }
    if (!brochure) {
      toast({
        variant: "destructive",
        title: "Brochure requerido",
        description: "Sube el PDF del brochure.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const slugBase = slugify(values.name);
      const slug = slugBase || `dev-${Date.now()}`;

      const { error } = await mockDb.createDevelopment({
        slug,
        name: values.name,
        agreement_partner: values.agreement_partner,
        commission_pct: values.commission_pct,
        location_colony: values.location_colony,
        location_municipality: values.location_municipality,
        stage: values.stage,
        price_range: values.price_range || null,
      } as any);

      if (error) throw error;

      const developmentId = `dev-${Date.now()}`;

      // Upload brochure first
      await uploadFile({ developmentId, kind: "brochure", file: brochure });

      // Then photos
      for (let i = 0; i < photos.length; i++) {
        await uploadFile({ developmentId, kind: "foto", file: photos[i], order: i });
      }

      toast({ title: "Desarrollo registrado", description: "Se guardó correctamente." });
      setOpen(false);
      form.reset();
      setPhotos([]);
      setBrochure(null);
      onCreated();
    } catch (e: any) {
      toast({
        variant: "destructive",
        title: "Error",
        description: e?.message || "No se pudo registrar el desarrollo.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>Meter desarrollo</Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle>Nuevo desarrollo</DialogTitle>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <ScrollArea className="-mx-6 px-6 max-h-[65vh]">
              <div className="space-y-5 pb-2">
                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Nombre del proyecto</Label>
                        <FormControl>
                          <Input {...field} placeholder="Ej. Torre Reforma" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="agreement_partner"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Con quién es el convenio</Label>
                        <FormControl>
                          <Input {...field} placeholder="Ej. Desarrolladora X" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <FormField
                    control={form.control}
                    name="commission_pct"
                    render={({ field }) => (
                      <FormItem>
                        <Label>% comisión</Label>
                        <FormControl>
                          <Input
                            type="number"
                            inputMode="decimal"
                            step="0.01"
                            {...field}
                            onChange={(e) => field.onChange(Number(e.target.value))}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="location_colony"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Colonia</Label>
                        <FormControl>
                          <Input {...field} placeholder="Ej. Del Valle" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="location_municipality"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Alcaldía</Label>
                        <FormControl>
                          <Input {...field} placeholder="Ej. Benito Juárez" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="stage"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Etapa</Label>
                        <Select value={field.value} onValueChange={field.onChange}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Selecciona" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="preventa">Preventa</SelectItem>
                            <SelectItem value="entrega_inmediata">Entrega inmediata</SelectItem>
                            <SelectItem value="oferta">Oferta</SelectItem>
                            <SelectItem value="otro">Otro</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="price_range"
                    render={({ field }) => (
                      <FormItem>
                        <Label>Rango de precio (opcional)</Label>
                        <FormControl>
                          <Input {...field} placeholder="Ej. 3.5M–5.2M" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <FileUploadField
                    label="Fotos (6–10)"
                    accept="image/*"
                    multiple
                    variant="primary"
                    kind="images"
                    files={photos}
                    onChange={(files) => setPhotos(files)}
                    helperText={photoError ? <span className="text-destructive">{photoError}</span> : null}
                    disabled={isSubmitting}
                  />

                  <FileUploadField
                    label="Brochure PDF"
                    accept="application/pdf"
                    variant="accent"
                    kind="pdf"
                    files={brochure ? [brochure] : []}
                    onChange={(files) => setBrochure(files[0] ?? null)}
                    helperText={<span>Obligatorio</span>}
                    disabled={isSubmitting}
                  />
                </div>
              </div>
            </ScrollArea>

            <div className="flex justify-end gap-3 pt-2">
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                Cancelar
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Registrando..." : "Finalizar registro"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
