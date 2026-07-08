import { cn } from "@/lib/utils";
import type { InvoiceStatus } from "@/types";
import { INVOICE_STATUS_LABELS } from "@/lib/constants";

const statusStyles: Record<InvoiceStatus, string> = {
  pending: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  processing: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  completed: "bg-fyra-100 text-fyra-800 dark:bg-fyra-900/30 dark:text-fyra-400",
  error: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

const statusDots: Record<InvoiceStatus, string> = {
  pending: "bg-amber-500",
  processing: "bg-blue-500 animate-pulse",
  completed: "bg-fyra",
  error: "bg-red-500",
};

interface StatusBadgeProps {
  status: InvoiceStatus;
  className?: string;
  showDot?: boolean;
}

/** Badge de estado para facturas */
export function StatusBadge({ status, className, showDot = true }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status],
        className
      )}
    >
      {showDot && (
        <span className={cn("h-1.5 w-1.5 rounded-full", statusDots[status])} />
      )}
      {INVOICE_STATUS_LABELS[status]}
    </span>
  );
}
