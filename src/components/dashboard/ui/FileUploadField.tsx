import { ReactNode, useId } from "react";
import { Upload, FileText, Image as ImageIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

type Variant = "primary" | "accent" | "muted";

type Props = {
  label: string;
  accept?: string;
  multiple?: boolean;
  onChange: (files: File[]) => void;
  files: File[];
  helperText?: ReactNode;
  variant?: Variant;
  kind?: "pdf" | "images" | "file";
  disabled?: boolean;
};

function kindIcon(kind: Props["kind"]) {
  if (kind === "pdf") return FileText;
  if (kind === "images") return ImageIcon;
  return Upload;
}

/**
 * Styled file input that matches the dashboard card aesthetic.
 * Uses semantic tokens only.
 */
export default function FileUploadField({
  label,
  accept,
  multiple,
  onChange,
  files,
  helperText,
  variant = "primary",
  kind = "file",
  disabled,
}: Props) {
  const id = useId();
  const Icon = kindIcon(kind);

  const accent =
    variant === "accent"
      ? "bg-accent/15 border-accent/30"
      : variant === "muted"
        ? "bg-muted/40 border-border"
        : "bg-primary/10 border-primary/20";

  const chip =
    variant === "accent"
      ? "bg-accent/20 text-accent-foreground"
      : variant === "muted"
        ? "bg-muted text-muted-foreground"
        : "bg-primary/15 text-primary";

  const summary = multiple
    ? files.length
      ? `${files.length} archivo(s) seleccionado(s)`
      : "Sin archivos"
    : files[0]
      ? files[0].name
      : "Sin archivo";

  return (
    <div className={cn("rounded-2xl border p-4", accent)}>
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Label htmlFor={id} className="text-sm">
            {label}
          </Label>
          <p className="mt-1 text-xs text-muted-foreground truncate">{summary}</p>
        </div>

        <div className={cn("shrink-0 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs", chip)}>
          <Icon className="h-3.5 w-3.5" />
          {kind === "images" ? "Fotos" : kind === "pdf" ? "PDF" : "Archivo"}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <input
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          className="sr-only"
          disabled={disabled}
          onChange={(e) => onChange(Array.from(e.target.files ?? []))}
        />

        <Button type="button" variant="outline" asChild disabled={disabled}>
          <label htmlFor={id} className="cursor-pointer">
            Elegir {multiple ? "archivos" : "archivo"}
          </label>
        </Button>

        {helperText ? <div className="text-xs text-muted-foreground">{helperText}</div> : <span />}
      </div>
    </div>
  );
}
