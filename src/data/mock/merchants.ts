import type { Merchant } from "@/types";

export const MOCK_MERCHANTS: Merchant[] = [
  {
    id: "m1",
    name: "OXXO",
    rfc: "ODO120601AB1",
    portalUrl: "https://facturacion.oxxo.com",
    logoUrl: null,
    category: "Conveniencia",
  },
  {
    id: "m2",
    name: "Walmart",
    rfc: "WME920101AB2",
    portalUrl: "https://facturacion.walmart.com.mx",
    logoUrl: null,
    category: "Retail",
  },
  {
    id: "m3",
    name: "Starbucks",
    rfc: "SME080101AB3",
    portalUrl: "https://facturacion.starbucks.com.mx",
    logoUrl: null,
    category: "Restaurantes",
  },
  {
    id: "m4",
    name: "Costco",
    rfc: "CME010101AB4",
    portalUrl: "https://facturacion.costco.com.mx",
    logoUrl: null,
    category: "Mayoreo",
  },
  {
    id: "m5",
    name: "Uber Eats",
    rfc: "UEM190101AB5",
    portalUrl: "https://facturacion.uber.com",
    logoUrl: null,
    category: "Delivery",
  },
  {
    id: "m6",
    name: "Amazon México",
    rfc: "AME010101AB6",
    portalUrl: "https://www.amazon.com.mx/gp/help/customer/display.html",
    logoUrl: null,
    category: "E-commerce",
  },
];

export function getMerchantById(id: string): Merchant | undefined {
  return MOCK_MERCHANTS.find((m) => m.id === id);
}

export function getMerchantByName(name: string): Merchant | undefined {
  return MOCK_MERCHANTS.find(
    (m) => m.name.toLowerCase() === name.toLowerCase()
  );
}
