import type { OcrProvider, TicketOcrData } from "@/types";
import { getMerchantByName } from "@/data/mock/merchants";

/** Mock OCR: simula extracción de datos de un ticket */
export class MockOcrProvider implements OcrProvider {
  async extractTicketData(_imageFile: File): Promise<TicketOcrData> {
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const merchants = ["OXXO", "Walmart", "Starbucks", "Costco"];
    const merchantName =
      merchants[Math.floor(Math.random() * merchants.length)];

    return {
      merchantName,
      amount: Math.round((Math.random() * 2000 + 50) * 100) / 100,
      purchaseDate: new Date().toISOString().split("T")[0],
      ticketNumber: `TKT-${Math.random().toString(36).slice(2, 8).toUpperCase()}`,
      confidence: 0.92 + Math.random() * 0.07,
    };
  }
}

export const ocrProvider = new MockOcrProvider();

/** Resuelve merchant ID a partir del nombre detectado por OCR */
export function resolveMerchantFromOcr(merchantName: string): string | null {
  const merchant = getMerchantByName(merchantName);
  return merchant?.id ?? null;
}
