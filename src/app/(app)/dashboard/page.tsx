"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  FileText,
  Clock,
  DollarSign,
  ScanLine,
  ArrowRight,
} from "lucide-react";
import { MetricCard } from "@/components/dashboard/metric-card";
import { InvoiceCard } from "@/components/invoices/invoice-card";
import { Button } from "@/components/ui/button";
import { Loader, Skeleton } from "@/components/shared/loader";
import { invoiceService } from "@/services/invoice.service";
import { profileService } from "@/services/profile.service";
import type { DashboardMetrics, Invoice } from "@/types";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [userName, setUserName] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [m, inv, user] = await Promise.all([
        invoiceService.getMetrics("user1"),
        invoiceService.getRecentInvoices("user1", 4),
        profileService.getUser("user1"),
      ]);
      setMetrics(m);
      setInvoices(inv);
      setUserName(user.fullName?.split(" ")[0] ?? "Usuario");
      setLoading(false);
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8">
        <Skeleton className="h-8 w-48" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <Loader label="Cargando dashboard..." />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl">
      {/* Saludo */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">
          Hola, {userName} 👋
        </h1>
        <p className="text-muted-foreground">
          Aquí está el resumen de tu facturación
        </p>
      </motion.div>

      {/* Métricas */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <MetricCard
          title="Facturas del mes"
          value={metrics!.invoicesThisMonth}
          icon={FileText}
          trend="+3 vs mes anterior"
          delay={0}
        />
        <MetricCard
          title="Tiempo ahorrado"
          value={metrics!.timeSavedHours}
          format="hours"
          icon={Clock}
          subtitle="Estimado este mes"
          delay={0.1}
        />
        <MetricCard
          title="Dinero facturado"
          value={metrics!.totalInvoiced}
          format="currency"
          icon={DollarSign}
          subtitle={`${metrics!.pendingCount} pendientes`}
          delay={0.2}
          className="sm:col-span-2 lg:col-span-1"
        />
      </div>

      {/* CTA solicitar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Link href="/request">
          <div className="group rounded-2xl border-2 border-dashed border-fyra/30 p-6 flex items-center justify-between hover:border-fyra/60 hover:bg-fyra/5 transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fyra/10 group-hover:bg-fyra/20 transition-colors">
                <ScanLine className="h-6 w-6 text-fyra" />
              </div>
              <div>
                <p className="font-semibold">Solicitar factura</p>
                <p className="text-sm text-muted-foreground">
                  Escanea o sube un ticket para facturar
                </p>
              </div>
            </div>
            <ArrowRight className="h-5 w-5 text-muted-foreground group-hover:text-fyra transition-colors" />
          </div>
        </Link>
      </motion.div>

      {/* Últimas facturas */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Últimas facturas</h2>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/wallet">
              Ver todas
              <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="space-y-3">
          {invoices.map((invoice) => (
            <InvoiceCard key={invoice.id} invoice={invoice} />
          ))}
        </div>
      </div>
    </div>
  );
}
