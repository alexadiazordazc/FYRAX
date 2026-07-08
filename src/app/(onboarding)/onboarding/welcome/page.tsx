"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Receipt } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";

export default function WelcomePage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <OnboardingProgress currentStep={1} />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center space-y-6 py-8"
      >
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-fyra/10">
          <Receipt className="h-10 w-10 text-fyra" />
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-bold tracking-tight">
            Bienvenido a FYRA
          </h1>
          <p className="text-muted-foreground text-lg max-w-sm">
            Simplifica tu facturación y ahorra horas cada mes capturando tickets
            y recibiendo CFDIs automáticamente.
          </p>
        </div>
      </motion.div>

      <Button size="lg" className="w-full" asChild>
        <Link href="/onboarding/how-it-works">
          Continuar
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
