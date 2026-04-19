import { motion } from "motion/react";
import type { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
  index?: number;
}

export function StatCard({
  label,
  value,
  icon,
  trend,
  trendUp,
  index = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      className="glass rounded-xl p-5 flex items-start gap-4"
      data-ocid={`stat.card.${index + 1}`}
    >
      <div className="p-2.5 rounded-lg bg-primary/10 text-primary flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-muted-foreground text-sm mb-1">{label}</p>
        <p className="font-display text-2xl font-bold text-foreground">
          {value}
        </p>
        {trend && (
          <p
            className={`text-xs mt-1 ${trendUp ? "text-[oklch(0.75_0.18_150)]" : "text-destructive"}`}
          >
            {trendUp ? "↑" : "↓"} {trend}
          </p>
        )}
      </div>
    </motion.div>
  );
}
