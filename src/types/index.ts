export type InvoiceStatus = "pending" | "processing" | "completed" | "error";

export interface User {
  id: string;
  email: string;
  fullName: string | null;
  avatarUrl: string | null;
  onboardingCompleted: boolean;
  createdAt: string;
}

export interface FiscalProfile {
  id: string;
  userId: string;
  rfc: string;
  legalName: string;
  taxRegime: string;
  postalCode: string;
  fiscalEmail: string;
  cfdiUse: string;
}

export interface Merchant {
  id: string;
  name: string;
  rfc: string | null;
  portalUrl: string | null;
  logoUrl: string | null;
  category: string | null;
}

export interface TicketOcrData {
  merchantName: string;
  amount: number;
  purchaseDate: string;
  ticketNumber?: string;
  confidence: number;
}

export interface Ticket {
  id: string;
  userId: string;
  merchantId: string | null;
  imageUrl: string | null;
  ocrData: TicketOcrData | null;
  amount: number;
  purchaseDate: string;
}

export interface Invoice {
  id: string;
  userId: string;
  merchantId: string;
  merchant: Merchant;
  ticketId: string | null;
  status: InvoiceStatus;
  amount: number;
  folio: string | null;
  pdfUrl: string | null;
  xmlUrl: string | null;
  errorMessage: string | null;
  requestedAt: string;
  completedAt: string | null;
}

export interface DashboardMetrics {
  invoicesThisMonth: number;
  timeSavedHours: number;
  totalInvoiced: number;
  pendingCount: number;
}

export interface Notification {
  id: string;
  userId: string;
  type: "invoice_completed" | "invoice_error" | "reminder" | "system";
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface NotificationSettings {
  emailEnabled: boolean;
  pushEnabled: boolean;
  invoiceUpdates: boolean;
  reminders: boolean;
  marketing: boolean;
}

/** Contrato para proveedores OCR (futuro: AI) */
export interface OcrProvider {
  extractTicketData(imageFile: File): Promise<TicketOcrData>;
}

/** Contrato para integración SAT (futuro) */
export interface SatProvider {
  validateRfc(rfc: string): Promise<{ valid: boolean; name?: string }>;
}

/** Contrato para sistemas POS (futuro) */
export interface PosProvider {
  syncTransactions(userId: string): Promise<Ticket[]>;
}

/** Contrato para asistente conversacional (futuro) */
export interface AssistantProvider {
  chat(message: string, context?: Record<string, unknown>): Promise<string>;
}

/** Contrato para recordatorios automáticos (futuro) */
export interface ReminderService {
  schedule(userId: string, ticketId: string, date: Date): Promise<void>;
}

export type InvoiceFilter = {
  status?: InvoiceStatus | "all";
  search?: string;
  dateFrom?: string;
  dateTo?: string;
};
