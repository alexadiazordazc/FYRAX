import type { Invoice, InvoiceFilter, DashboardMetrics } from "@/types";
import {
  MOCK_INVOICES,
  MOCK_METRICS,
} from "@/data/mock/invoices";

/**
 * Servicio de facturas — MVP usa datos mock.
 * Futuro: consultas Prisma + Supabase con RLS.
 */
export class InvoiceService {
  async getMetrics(_userId: string): Promise<DashboardMetrics> {
    await this.simulateDelay();
    return MOCK_METRICS;
  }

  async getRecentInvoices(
    _userId: string,
    limit = 5
  ): Promise<Invoice[]> {
    await this.simulateDelay();
    return MOCK_INVOICES.slice(0, limit);
  }

  async getAllInvoices(
    _userId: string,
    filter?: InvoiceFilter
  ): Promise<Invoice[]> {
    await this.simulateDelay();
    let results = [...MOCK_INVOICES];

    if (filter?.status && filter.status !== "all") {
      results = results.filter((inv) => inv.status === filter.status);
    }

    if (filter?.search) {
      const q = filter.search.toLowerCase();
      results = results.filter(
        (inv) =>
          inv.merchant.name.toLowerCase().includes(q) ||
          inv.folio?.toLowerCase().includes(q)
      );
    }

    return results.sort(
      (a, b) =>
        new Date(b.requestedAt).getTime() - new Date(a.requestedAt).getTime()
    );
  }

  async getInvoiceById(
    _userId: string,
    invoiceId: string
  ): Promise<Invoice | null> {
    await this.simulateDelay();
    return MOCK_INVOICES.find((inv) => inv.id === invoiceId) ?? null;
  }

  async requestInvoice(
    _userId: string,
    data: {
      merchantId: string;
      amount: number;
      purchaseDate: string;
      ticketId?: string;
    }
  ): Promise<Invoice> {
    await this.simulateDelay(2000);
    const { MOCK_MERCHANTS } = await import("@/data/mock/merchants");
    const merchant = MOCK_MERCHANTS.find((m) => m.id === data.merchantId);

    return {
      id: `inv-${Date.now()}`,
      userId: _userId,
      merchantId: data.merchantId,
      merchant: merchant!,
      ticketId: data.ticketId ?? null,
      status: "pending",
      amount: data.amount,
      folio: null,
      pdfUrl: null,
      xmlUrl: null,
      errorMessage: null,
      requestedAt: new Date().toISOString(),
      completedAt: null,
    };
  }

  private simulateDelay(ms = 300): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const invoiceService = new InvoiceService();
