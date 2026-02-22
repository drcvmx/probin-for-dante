import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

type Props = {
  eyebrow?: ReactNode;
  title?: ReactNode;
  right?: ReactNode;
  children: ReactNode;
  className?: string;
  headerClassName?: string;
};

/**
 * PROBIN Dashboard card: header strip + elevated body.
 * Uses only semantic tokens.
 */
export default function ProbinCard({
  eyebrow,
  title,
  right,
  children,
  className,
  headerClassName,
}: Props) {
  return (
    <Card
      className={cn(
        "group overflow-hidden rounded-2xl border bg-card shadow-lg transition-all",
        "hover:shadow-2xl",
        className,
      )}
    >
      {(eyebrow || title || right) && (
        <div
          className={cn(
            "relative border-b px-5 py-4",
            "bg-gradient-to-br from-primary/12 via-background to-background",
            headerClassName,
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              {eyebrow ? <p className="text-sm text-muted-foreground truncate">{eyebrow}</p> : null}
              {title ? (
                <h3 className="mt-0.5 text-lg font-semibold text-foreground truncate">{title}</h3>
              ) : null}
            </div>
            {right ? <div className="shrink-0 flex items-center gap-2">{right}</div> : null}
          </div>
        </div>
      )}

      <div className="p-5">{children}</div>
    </Card>
  );
}
