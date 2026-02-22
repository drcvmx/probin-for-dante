import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type Props = {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick?: () => void;
  disabled?: boolean;
  active?: boolean;
};

export default function ModuleCard({
  title,
  description,
  icon: Icon,
  onClick,
  disabled,
  active,
}: Props) {
  const isInteractive = Boolean(onClick) && !disabled;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={isInteractive ? { y: -4, scale: 1.01 } : undefined}
      whileTap={isInteractive ? { scale: 0.98 } : undefined}
    >
      <Card
        role={isInteractive ? "button" : undefined}
        tabIndex={isInteractive ? 0 : -1}
        onClick={isInteractive ? onClick : undefined}
        onKeyDown={(e) => {
          if (!isInteractive) return;
          if (e.key === "Enter" || e.key === " ") onClick?.();
        }}
        aria-disabled={disabled ? true : undefined}
        className={cn(
          "group relative overflow-hidden rounded-2xl border bg-card p-6 text-left shadow-lg transition-all",
          isInteractive &&
            "cursor-pointer hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          disabled && "opacity-50 cursor-not-allowed",
          active
            ? "border-primary bg-gradient-to-br from-primary/12 via-card to-card shadow-primary/10"
            : "border-border hover:border-primary/40 hover:bg-gradient-to-br hover:from-primary/8 hover:via-card hover:to-card",
        )}
      >
        {/* Active indicator dot */}
        {active && !disabled && (
          <div className="absolute top-4 right-4 w-3 h-3 rounded-full bg-primary animate-pulse" />
        )}

        <div className="flex items-start gap-4">
          <div
            className={cn(
              "flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border bg-muted/40 backdrop-blur-sm transition-colors",
              active
                ? "border-primary/30 bg-primary/12"
                : "border-border group-hover:border-primary/30 group-hover:bg-primary/8",
            )}
          >
            <Icon className={cn("h-7 w-7", active ? "text-primary" : "text-foreground group-hover:text-primary")} />
          </div>
          <div className="min-w-0 flex-1">
            <h3
              className={cn(
                "text-xl font-bold tracking-tight transition-colors",
                active ? "text-primary" : "text-foreground group-hover:text-primary",
              )}
            >
              {title}
            </h3>
            <p className="mt-1.5 text-sm text-muted-foreground">{description}</p>
          </div>
        </div>

        {/* Hover gradient glow effect */}
        <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100">
          <div className="absolute -right-24 -top-24 h-48 w-48 rounded-full bg-primary/20 blur-3xl" />
        </div>
      </Card>
    </motion.div>
  );
}
