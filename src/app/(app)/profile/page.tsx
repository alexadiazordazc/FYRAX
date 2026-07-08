"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LogOut, Bell, Shield, User } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { FiscalProfileForm } from "@/components/onboarding/fiscal-profile-form";
import { Loader, Skeleton } from "@/components/shared/loader";
import { profileService } from "@/services/profile.service";
import { authService, isDemoMode } from "@/services/auth.service";
import { getInitials } from "@/lib/utils";
import { TAX_REGIMES, CFDI_USES } from "@/lib/constants";
import type { FiscalProfile, NotificationSettings } from "@/types";
import type { FiscalProfileInput } from "@/validations/auth.schema";

/** Página de perfil y configuración */
export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<{ fullName: string | null; email: string } | null>(null);
  const [fiscalProfile, setFiscalProfile] = useState<FiscalProfile | null>(null);
  const [notifSettings, setNotifSettings] = useState<NotificationSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [savingNotifs, setSavingNotifs] = useState(false);

  useEffect(() => {
    async function load() {
      const [u, fp, ns] = await Promise.all([
        profileService.getUser("user1"),
        profileService.getFiscalProfile("user1"),
        profileService.getNotificationSettings("user1"),
      ]);
      setUser(u);
      setFiscalProfile(fp);
      setNotifSettings(ns);
      setLoading(false);
    }
    load();
  }, []);

  const handleFiscalSave = async (data: FiscalProfileInput) => {
    const updated = await profileService.saveFiscalProfile("user1", data);
    setFiscalProfile(updated);
  };

  const handleNotifChange = async (key: keyof NotificationSettings, value: boolean) => {
    if (!notifSettings) return;
    const updated = { ...notifSettings, [key]: value };
    setNotifSettings(updated);
    setSavingNotifs(true);
    await profileService.saveNotificationSettings("user1", updated);
    setSavingNotifs(false);
  };

  const handleLogout = async () => {
    if (!isDemoMode()) {
      await authService.signOut();
    }
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="max-w-2xl space-y-6">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  const regimeLabel = TAX_REGIMES.find((r) => r.value === fiscalProfile?.taxRegime)?.label;
  const cfdiLabel = CFDI_USES.find((u) => u.value === fiscalProfile?.cfdiUse)?.label;

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header perfil */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-4"
      >
        <Avatar className="h-16 w-16">
          <AvatarFallback className="bg-fyra/20 text-fyra text-lg">
            {getInitials(user!.fullName ?? "U")}
          </AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-2xl font-bold">{user!.fullName}</h1>
          <p className="text-muted-foreground">{user!.email}</p>
        </div>
      </motion.div>

      <Tabs defaultValue="fiscal">
        <TabsList className="w-full">
          <TabsTrigger value="fiscal" className="flex-1">
            <Shield className="h-4 w-4 mr-2" />
            Fiscal
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex-1">
            <Bell className="h-4 w-4 mr-2" />
            Notificaciones
          </TabsTrigger>
          <TabsTrigger value="account" className="flex-1">
            <User className="h-4 w-4 mr-2" />
            Cuenta
          </TabsTrigger>
        </TabsList>

        {/* Datos fiscales */}
        <TabsContent value="fiscal" className="mt-6 space-y-6">
          {fiscalProfile && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Datos actuales</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-muted-foreground">RFC</p>
                  <p className="font-medium font-mono">{fiscalProfile.rfc}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Régimen</p>
                  <p className="font-medium">{regimeLabel ?? fiscalProfile.taxRegime}</p>
                </div>
                <div className="col-span-2">
                  <p className="text-muted-foreground">Razón social</p>
                  <p className="font-medium">{fiscalProfile.legalName}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Uso CFDI</p>
                  <p className="font-medium">{cfdiLabel ?? fiscalProfile.cfdiUse}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">C.P.</p>
                  <p className="font-medium">{fiscalProfile.postalCode}</p>
                </div>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Editar perfil fiscal</CardTitle>
            </CardHeader>
            <CardContent>
              <FiscalProfileForm
                defaultValues={fiscalProfile ?? undefined}
                onSubmit={handleFiscalSave}
                submitLabel="Actualizar datos"
              />
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notificaciones */}
        <TabsContent value="notifications" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Preferencias de notificación</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {notifSettings && (
                <>
                  {[
                    { key: "emailEnabled" as const, label: "Correo electrónico", desc: "Recibe actualizaciones por email" },
                    { key: "pushEnabled" as const, label: "Notificaciones push", desc: "Alertas en tu dispositivo" },
                    { key: "invoiceUpdates" as const, label: "Estado de facturas", desc: "Cuando una factura cambie de estado" },
                    { key: "reminders" as const, label: "Recordatorios", desc: "Tickets sin facturar después de 7 días" },
                    { key: "marketing" as const, label: "Novedades FYRA", desc: "Nuevas funciones y promociones" },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between">
                      <div>
                        <Label htmlFor={item.key}>{item.label}</Label>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      <Switch
                        id={item.key}
                        checked={notifSettings[item.key]}
                        onCheckedChange={(v) => handleNotifChange(item.key, v)}
                        disabled={savingNotifs}
                      />
                    </div>
                  ))}
                </>
              )}
              {savingNotifs && <Loader size="sm" label="Guardando..." />}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Cuenta */}
        <TabsContent value="account" className="mt-6 space-y-4">
          <Card>
            <CardContent className="p-6 space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Correo</p>
                <p className="font-medium">{user!.email}</p>
              </div>
              <Separator />
              <div>
                <p className="text-sm text-muted-foreground">Miembro desde</p>
                <p className="font-medium">Enero 2026</p>
              </div>
            </CardContent>
          </Card>

          <Button
            variant="destructive"
            className="w-full"
            onClick={handleLogout}
          >
            <LogOut className="h-4 w-4 mr-2" />
            Cerrar sesión
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
