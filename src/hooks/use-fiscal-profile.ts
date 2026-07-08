"use client";

import { useState, useEffect } from "react";
import { profileService } from "@/services/profile.service";
import type { FiscalProfile } from "@/types";

/** Hook para perfil fiscal del usuario */
export function useFiscalProfile() {
  const [profile, setProfile] = useState<FiscalProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    profileService.getFiscalProfile("user1").then((data) => {
      setProfile(data);
      setLoading(false);
    });
  }, []);

  return { profile, loading };
}
