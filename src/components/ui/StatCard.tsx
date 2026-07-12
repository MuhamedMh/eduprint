import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  trend?: string;
  className?: string;
  accent?: "gold" | "navy" | "green" | "red" | "amber";
}

const accentStyles = {
  gold: "bg-gold/10 text-gold border-gold/20",
  navy: "bg-navy/10 text-navy border-navy/20",
  green: "bg-emerald-50 text-emerald-600 border-emerald-200",
  red: "bg-red-50 text-red-600 border-red-200",
  amber: "bg-amber-50 text-amber-600 border-amber-200",
};

/** Stat card for dashboard KPIs */
export default function StatCard({
  label,
  value,
  icon: Icon,
  trend,
  className,
  accent = "navy",
}: StatCardProps) {
  return (
    <div className={cn("glass-card p-4 sm:p-5", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs text-gray-500 sm:text-sm">{label}</p>
          <p className="mt-1 text-2xl font-bold text-navy sm:text-3xl">{value}</p>
          {trend && <p className="mt-1 text-xs text-emerald-600">{trend}</p>}
        </div>
        <div className={cn("rounded-xl border p-2.5", accentStyles[accent])}>
          <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
        </div>
      </div>
    </div>
  );
}
