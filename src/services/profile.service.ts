import type { FiscalProfile, NotificationSettings } from "@/types";
import {
  MOCK_FISCAL_PROFILE,
  MOCK_NOTIFICATION_SETTINGS,
  MOCK_USER,
} from "@/data/mock/invoices";
import type { FiscalProfileInput } from "@/validations/auth.schema";

/**
 * Servicio de perfil fiscal — MVP usa datos mock.
 */
export class ProfileService {
  async getUser(_userId: string) {
    await this.simulateDelay();
    return MOCK_USER;
  }

  async getFiscalProfile(_userId: string): Promise<FiscalProfile | null> {
    await this.simulateDelay();
    return MOCK_FISCAL_PROFILE;
  }

  async saveFiscalProfile(
    _userId: string,
    data: FiscalProfileInput
  ): Promise<FiscalProfile> {
    await this.simulateDelay(1000);
    return {
      id: MOCK_FISCAL_PROFILE.id,
      userId: _userId,
      ...data,
    };
  }

  async getNotificationSettings(
    _userId: string
  ): Promise<NotificationSettings> {
    await this.simulateDelay();
    return MOCK_NOTIFICATION_SETTINGS;
  }

  async saveNotificationSettings(
    _userId: string,
    settings: NotificationSettings
  ): Promise<NotificationSettings> {
    await this.simulateDelay(500);
    return settings;
  }

  async completeOnboarding(_userId: string): Promise<void> {
    await this.simulateDelay(300);
  }

  private simulateDelay(ms = 300): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}

export const profileService = new ProfileService();
