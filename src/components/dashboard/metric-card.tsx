"use client";

import { motion } from "framer-motion";
import { cn, formatCurrency } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import type { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: string;
  format?: "number" | "currency" | "hours";
  className?: string;
  delay?: number;
}

/** Tarjeta de métrica para el dashboard */
export function MetricCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  format = "number",
  className,
  delay = 0,
}: MetricCardProps) {
  const formattedValue =
    format === "currency"
      ? formatCurrency(Number(value))
      : format === "hours"
        ? `${value} hrs`
        : value;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <Card className={cn("relative overflow-hidden", className)}>
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{title}</p>
              <p className="mt-2 text-3xl font-bold tracking-tight">
                {formattedValue}
              </p>
              {subtitle && (
                <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>
              )}
              {trend && (
                <p className="mt-2 text-xs text-fyra font-medium">{trend}</p>
              )}
            </div>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-fyra/10">
              <Icon className="h-5 w-5 text-fyra" />
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
