"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  fiscalProfileSchema,
  type FiscalProfileInput,
} from "@/validations/auth.schema";
import { TAX_REGIMES, CFDI_USES } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader } from "@/components/shared/loader";

interface FiscalProfileFormProps {
  defaultValues?: Partial<FiscalProfileInput>;
  onSubmit: (data: FiscalProfileInput) => Promise<void>;
  submitLabel?: string;
}

/** Formulario de perfil fiscal con validación Zod */
export function FiscalProfileForm({
  defaultValues,
  onSubmit,
  submitLabel = "Guardar perfil fiscal",
}: FiscalProfileFormProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FiscalProfileInput>({
    resolver: zodResolver(fiscalProfileSchema),
    defaultValues: {
      rfc: "",
      legalName: "",
      taxRegime: "",
      postalCode: "",
      fiscalEmail: "",
      cfdiUse: "G03",
      ...defaultValues,
    },
  });

  const taxRegime = watch("taxRegime");
  const cfdiUse = watch("cfdiUse");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="rfc">RFC</Label>
        <Input
          id="rfc"
          placeholder="XAXX010101000"
          {...register("rfc")}
          className="uppercase"
        />
        {errors.rfc && (
          <p className="text-sm text-destructive">{errors.rfc.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="legalName">Razón social / Nombre</Label>
        <Input
          id="legalName"
          placeholder="Nombre como aparece en el SAT"
          {...register("legalName")}
        />
        {errors.legalName && (
          <p className="text-sm text-destructive">{errors.legalName.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label>Régimen fiscal</Label>
        <Select
          value={taxRegime}
          onValueChange={(v) => setValue("taxRegime", v, { shouldValidate: true })}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecciona tu régimen" />
          </SelectTrigger>
          <SelectContent>
            {TAX_REGIMES.map((regime) => (
              <SelectItem key={regime.value} value={regime.value}>
                {regime.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.taxRegime && (
          <p className="text-sm text-destructive">{errors.taxRegime.message}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="postalCode">Código postal</Label>
          <Input id="postalCode" placeholder="06600" {...register("postalCode")} />
          {errors.postalCode && (
            <p className="text-sm text-destructive">{errors.postalCode.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label>Uso de CFDI</Label>
          <Select
            value={cfdiUse}
            onValueChange={(v) => setValue("cfdiUse", v, { shouldValidate: true })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Uso de CFDI" />
            </SelectTrigger>
            <SelectContent>
              {CFDI_USES.slice(0, 12).map((use) => (
                <SelectItem key={use.value} value={use.value}>
                  {use.value} — {use.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.cfdiUse && (
            <p className="text-sm text-destructive">{errors.cfdiUse.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="fiscalEmail">Correo fiscal</Label>
        <Input
          id="fiscalEmail"
          type="email"
          placeholder="facturacion@empresa.com"
          {...register("fiscalEmail")}
        />
        {errors.fiscalEmail && (
          <p className="text-sm text-destructive">{errors.fiscalEmail.message}</p>
        )}
      </div>

      <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
        {isSubmitting ? <Loader size="sm" label="" /> : submitLabel}
      </Button>
    </form>
  );
}
