"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SearchBar } from "@/components/shared/search-bar";
import { InvoiceCard } from "@/components/invoices/invoice-card";
import { Loader, Skeleton } from "@/components/shared/loader";
import { invoiceService } from "@/services/invoice.service";
import type { Invoice, InvoiceStatus } from "@/types";

/** Billetera digital de facturas */
export default function WalletPage() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [shareDialog, setShareDialog] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      const data = await invoiceService.getAllInvoices("user1");
      setInvoices(data);
      setLoading(false);
    }
    load();
  }, []);

  const filtered = useMemo(() => {
    return invoices.filter((inv) => {
      const matchesSearch =
        !search ||
        inv.merchant.name.toLowerCase().includes(search.toLowerCase()) ||
        inv.folio?.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
        statusFilter === "all" || inv.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [invoices, search, statusFilter]);

  const handleDownload = (id: string, type: "pdf" | "xml") => {
    // MVP: simular descarga
    alert(`Descargando ${type.toUpperCase()} de factura ${id} (demo)`);
  };

  if (loading) {
    return (
      <div className="space-y-6 max-w-3xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-10 w-full" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Billetera de facturas</h1>
        <p className="text-muted-foreground mt-1">
          {invoices.length} facturas · {filtered.length} mostradas
        </p>
      </div>

      {/* Filtros */}
      <div className="flex flex-col sm:flex-row gap-3">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Buscar por comercio o folio..."
          className="flex-1"
        />
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as InvoiceStatus | "all")}
        >
          <SelectTrigger className="w-full sm:w-44">
            <SelectValue placeholder="Estado" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todos</SelectItem>
            <SelectItem value="pending">Pendiente</SelectItem>
            <SelectItem value="processing">En proceso</SelectItem>
            <SelectItem value="completed">Facturada</SelectItem>
            <SelectItem value="error">Error</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Lista */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <p>No se encontraron facturas</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((invoice, i) => (
            <motion.div
              key={invoice.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <InvoiceCard
                invoice={invoice}
                variant="full"
                onDownloadPdf={(id) => handleDownload(id, "pdf")}
                onDownloadXml={(id) => handleDownload(id, "xml")}
                onShare={(id) => setShareDialog(id)}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Dialog compartir */}
      <Dialog open={!!shareDialog} onOpenChange={() => setShareDialog(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Compartir factura</DialogTitle>
            <DialogDescription>
              En la versión completa podrás compartir por correo o enlace seguro.
            </DialogDescription>
          </DialogHeader>
          <div className="rounded-lg bg-muted p-4 text-sm font-mono break-all">
            https://fyra.app/share/{shareDialog}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
