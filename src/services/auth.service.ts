import { createClient } from "@/lib/supabase/client";

export type AuthProvider = "email" | "google" | "apple";

/**
 * Servicio de autenticación con Supabase Auth.
 * En MVP sin Supabase configurado, las rutas usan modo demo.
 */
export class AuthService {
  private supabase = createClient();

  async signInWithEmail(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  async signUpWithEmail(email: string, password: string, fullName: string) {
    return this.supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName },
      },
    });
  }

  async signInWithOAuth(provider: "google" | "apple") {
    return this.supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard`,
      },
    });
  }

  async signOut() {
    return this.supabase.auth.signOut();
  }

  async getSession() {
    return this.supabase.auth.getSession();
  }
}

export const authService = new AuthService();

/** Flag para modo demo cuando Supabase no está configurado */
export function isDemoMode(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
  return !url || url.includes("your-project");
}
