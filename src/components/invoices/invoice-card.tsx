"use client";

import { motion } from "framer-motion";
import { formatCurrency, formatDate } from "@/lib/utils";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Invoice } from "@/types";
import { FileText, Download, Share2, Store } from "lucide-react";

interface InvoiceCardProps {
  invoice: Invoice;
  variant?: "compact" | "full";
  onDownloadPdf?: (id: string) => void;
  onDownloadXml?: (id: string) => void;
  onShare?: (id: string) => void;
}

/** Tarjeta de factura reutilizable */
export function InvoiceCard({
  invoice,
  variant = "compact",
  onDownloadPdf,
  onDownloadXml,
  onShare,
}: InvoiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden">
        <CardContent className="p-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3 min-w-0">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Store className="h-5 w-5 text-muted-foreground" />
              </div>
              <div className="min-w-0">
                <p className="font-medium truncate">{invoice.merchant.name}</p>
                <p className="text-sm text-muted-foreground">
                  {formatDate(invoice.requestedAt)}
                  {invoice.folio && ` · Folio ${invoice.folio}`}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <p className="font-semibold">{formatCurrency(invoice.amount)}</p>
              <StatusBadge status={invoice.status} className="mt-1" />
            </div>
          </div>

          {invoice.status === "error" && invoice.errorMessage && (
            <p className="mt-3 text-sm text-destructive bg-destructive/10 rounded-lg px-3 py-2">
              {invoice.errorMessage}
            </p>
          )}

          {variant === "full" && invoice.status === "completed" && (
            <div className="mt-4 flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDownloadPdf?.(invoice.id)}
              >
                <FileText className="h-4 w-4" />
                PDF
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDownloadXml?.(invoice.id)}
              >
                <Download className="h-4 w-4" />
                XML
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onShare?.(invoice.id)}
              >
                <Share2 className="h-4 w-4" />
                Compartir
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
