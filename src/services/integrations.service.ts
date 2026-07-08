import type { SatProvider, PosProvider, AssistantProvider, ReminderService } from "@/types";

/** Stub SAT — preparado para integración futura con webservice del SAT */
export class StubSatProvider implements SatProvider {
  async validateRfc(rfc: string) {
    await new Promise((r) => setTimeout(r, 500));
    const valid = /^[A-ZÑ&]{3,4}\d{6}[A-Z0-9]{3}$/i.test(rfc);
    return { valid, name: valid ? "Contribuyente (stub)" : undefined };
  }

  /** Futuro: consulta de lista negra 69-B */
  async checkBlacklist(_rfc: string): Promise<boolean> {
    return false;
  }
}

/** Stub POS — preparado para integración con sistemas punto de venta */
export class StubPosProvider implements PosProvider {
  async syncTransactions(_userId: string) {
    return [];
  }
}

/** Stub asistente conversacional */
export class StubAssistantProvider implements AssistantProvider {
  async chat(message: string) {
    await new Promise((r) => setTimeout(r, 800));
    return `Asistente FYRA (demo): Recibí tu mensaje "${message}". Pronto podré ayudarte con facturación, recordatorios y consultas fiscales.`;
  }
}

/** Stub recordatorios automáticos */
export class StubReminderService implements ReminderService {
  async schedule(_userId: string, _ticketId: string, _date: Date) {
    // Futuro: integrar con cron jobs o Supabase Edge Functions
  }
}

export const satProvider = new StubSatProvider();
export const posProvider = new StubPosProvider();
export const assistantProvider = new StubAssistantProvider();
export const reminderService = new StubReminderService();
