import Link from "next/link";
import { ArrowRight, Scan, Zap, Wallet } from "lucide-react";
import { Logo } from "@/components/shared/logo";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/shared/theme-toggle";

const features = [
  {
    icon: Scan,
    title: "Escanea tickets",
    description: "Fotografía o sube tu ticket. FYRA extrae los datos automáticamente.",
  },
  {
    icon: Zap,
    title: "Automatiza solicitudes",
    description: "Olvídate de entrar al portal de cada tienda. Nosotros lo hacemos por ti.",
  },
  {
    icon: Wallet,
    title: "Billetera digital",
    description: "Todas tus facturas organizadas, descargables y compartibles en un solo lugar.",
  },
];

/** Landing page pública */
export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-xl">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Logo />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" asChild>
              <Link href="/login">Iniciar sesión</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Comenzar gratis</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="container mx-auto px-4 py-24 md:py-32">
        <div className="mx-auto max-w-3xl text-center space-y-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 rounded-full border bg-muted/50 px-4 py-1.5 text-sm">
            <span className="h-2 w-2 rounded-full bg-fyra animate-pulse" />
            Simplifica tu facturación en México
          </div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-balance">
            Factura en segundos,{" "}
            <span className="text-fyra">no en horas</span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            FYRA centraliza tus datos fiscales, automatiza solicitudes de factura
            y organiza tus CFDIs. Deja de repetir tu RFC en cada portal de tienda.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/register">
                Comenzar gratis
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link href="/login">Ver demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="container mx-auto px-4 py-24 border-t">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group rounded-2xl border p-8 transition-all hover:shadow-lg hover:border-fyra/30 animate-fade-in"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fyra/10 mb-6 group-hover:bg-fyra/20 transition-colors">
                <feature.icon className="h-6 w-6 text-fyra" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-4 py-24">
        <div className="rounded-3xl gradient-fyra p-12 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Empieza a ahorrar tiempo hoy
          </h2>
          <p className="text-white/80 mb-8 max-w-lg mx-auto">
            Únete a miles de personas en México que ya simplificaron su facturación con FYRA.
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/register">Crear cuenta gratis</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <Logo size="sm" />
          <p>© 2026 FYRA. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
