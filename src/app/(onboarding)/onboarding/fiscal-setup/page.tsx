"use client";

import { useRouter } from "next/navigation";
import { FiscalProfileForm } from "@/components/onboarding/fiscal-profile-form";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";
import { profileService } from "@/services/profile.service";
import type { FiscalProfileInput } from "@/validations/auth.schema";

export default function FiscalSetupPage() {
  const router = useRouter();

  const handleSubmit = async (data: FiscalProfileInput) => {
    await profileService.saveFiscalProfile("user1", data);
    await profileService.completeOnboarding("user1");
    router.push("/dashboard");
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <OnboardingProgress currentStep={3} />

      <div className="space-y-2">
        <h1 className="text-2xl font-bold">Perfil fiscal</h1>
        <p className="text-muted-foreground">
          Configura tus datos fiscales una sola vez. FYRA los usará en cada solicitud.
        </p>
      </div>

      <FiscalProfileForm onSubmit={handleSubmit} submitLabel="Completar configuración" />
    </div>
  );
}
