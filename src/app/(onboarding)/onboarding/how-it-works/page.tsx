"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Camera, Send, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { OnboardingProgress } from "@/components/onboarding/onboarding-progress";

const steps = [
  {
    icon: Camera,
    step: "1",
    title: "Captura tu ticket",
    description: "Escanea, fotografía o sube la imagen de tu ticket de compra.",
  },
  {
    icon: Send,
    step: "2",
    title: "FYRA solicita por ti",
    description: "Usamos tus datos fiscales para solicitar la factura al comercio.",
  },
  {
    icon: Wallet,
    step: "3",
    title: "Recibe en tu billetera",
    description: "Descarga PDF y XML cuando esté lista. Todo organizado.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="space-y-8 animate-fade-in">
      <OnboardingProgress currentStep={2} />

      <div className="space-y-2 text-center">
        <h1 className="text-2xl font-bold">¿Cómo funciona?</h1>
        <p className="text-muted-foreground">
          Tres pasos simples para olvidarte de los portales de facturación
        </p>
      </div>

      <div className="space-y-4">
        {steps.map((item, i) => (
          <motion.div
            key={item.step}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className="flex gap-4 rounded-xl border p-4"
          >
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fyra/10">
              <item.icon className="h-6 w-6 text-fyra" />
            </div>
            <div>
              <p className="text-xs font-medium text-fyra mb-1">Paso {item.step}</p>
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <Button size="lg" className="w-full" asChild>
        <Link href="/onboarding/fiscal-setup">
          Configurar perfil fiscal
          <ArrowRight className="ml-2 h-4 w-4" />
        </Link>
      </Button>
    </div>
  );
}
