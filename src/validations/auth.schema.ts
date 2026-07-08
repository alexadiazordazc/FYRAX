import { z } from "zod";
import { isValidRfc } from "@/lib/utils";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "El correo es requerido")
    .email("Correo electrónico inválido"),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres"),
});

export const registerSchema = loginSchema
  .extend({
    fullName: z.string().min(2, "El nombre debe tener al menos 2 caracteres"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden",
    path: ["confirmPassword"],
  });

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;

export const fiscalProfileSchema = z.object({
  rfc: z
    .string()
    .min(12, "RFC inválido")
    .max(13, "RFC inválido")
    .transform((val) => val.toUpperCase())
    .refine(isValidRfc, "Formato de RFC inválido"),
  legalName: z
    .string()
    .min(3, "La razón social es requerida")
    .max(200, "Máximo 200 caracteres"),
  taxRegime: z.string().min(1, "Selecciona un régimen fiscal"),
  postalCode: z
    .string()
    .regex(/^\d{5}$/, "Código postal debe ser de 5 dígitos"),
  fiscalEmail: z
    .string()
    .min(1, "El correo fiscal es requerido")
    .email("Correo electrónico inválido"),
  cfdiUse: z.string().min(1, "Selecciona un uso de CFDI"),
});

export type FiscalProfileInput = z.infer<typeof fiscalProfileSchema>;

export const manualTicketSchema = z.object({
  merchantName: z.string().min(1, "El comercio es requerido"),
  amount: z.coerce.number().positive("El monto debe ser mayor a 0"),
  purchaseDate: z.string().min(1, "La fecha es requerida"),
});

export type ManualTicketInput = z.infer<typeof manualTicketSchema>;

export const notificationSettingsSchema = z.object({
  emailEnabled: z.boolean(),
  pushEnabled: z.boolean(),
  invoiceUpdates: z.boolean(),
  reminders: z.boolean(),
  marketing: z.boolean(),
});

export type NotificationSettingsInput = z.infer<typeof notificationSettingsSchema>;
