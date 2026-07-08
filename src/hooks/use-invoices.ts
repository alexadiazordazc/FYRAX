"use client";

import { useState, useEffect, useCallback } from "react";
import { invoiceService } from "@/services/invoice.service";
import type { Invoice, InvoiceFilter } from "@/types";

/** Hook para gestionar facturas del usuario */
export function useInvoices(filter?: InvoiceFilter) {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await invoiceService.getAllInvoices("user1", filter);
      setInvoices(data);
    } catch {
      setError("Error al cargar facturas");
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { invoices, loading, error, refresh };
}
