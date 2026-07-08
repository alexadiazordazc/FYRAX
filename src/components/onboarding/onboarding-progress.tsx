"use client";

import { cn } from "@/lib/utils";

interface OnboardingProgressProps {
  currentStep: number;
  totalSteps?: number;
  className?: string;
}

/** Indicador de progreso del onboarding */
export function OnboardingProgress({
  currentStep,
  totalSteps = 3,
  className,
}: OnboardingProgressProps) {
  return (
    <div className={cn("flex items-center gap-2", className)} aria-label={`Paso ${currentStep} de ${totalSteps}`}>
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div
          key={i}
          className={cn(
            "h-1.5 flex-1 rounded-full transition-all duration-500",
            i < currentStep ? "bg-fyra" : "bg-muted"
          )}
        />
      ))}
    </div>
  );
}
