# FYRA

**Simplifica el proceso de facturación para ahorrar tiempo a las personas.**

FYRA es una plataforma que centraliza, automatiza y organiza el proceso de facturación en México. No reemplaza al SAT ni genera facturas directamente — actúa como intermediario inteligente entre el usuario y los portales de facturación de cada comercio.

## Stack tecnológico

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion
- **Backend:** Next.js App Router, Prisma ORM, PostgreSQL (Supabase)
- **Auth:** Supabase Auth (email, Google, Apple)
- **Forms:** React Hook Form + Zod
- **Arquitectura:** Clean Architecture, SOLID, interfaces extensibles

## Inicio rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env.local
# Edita .env.local con tus credenciales de Supabase

# 3. Generar cliente Prisma y aplicar schema
npm run db:generate
npm run db:push

# 4. (Opcional) Seed de comercios
npm run db:seed

# 5. Aplicar políticas RLS en Supabase SQL Editor
# Ejecuta: supabase/migrations/001_rls_policies.sql

# 6. Iniciar desarrollo
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000).

### Modo demo

Sin configurar Supabase, la app funciona en **modo demo** con datos simulados. Cualquier credencial en login te lleva al dashboard.

## Estructura del proyecto

```
src/
├── app/              # Rutas (App Router)
│   ├── (auth)/       # Login, registro
│   ├── (onboarding)/ # 3 pantallas de onboarding
│   └── (app)/        # Dashboard, solicitar, billetera, perfil
├── components/       # UI reutilizable
├── services/         # Lógica de negocio
├── data/mock/        # Datos simulados MVP
├── hooks/            # Custom hooks
├── lib/              # Utilidades, Supabase, Prisma
├── types/            # TypeScript interfaces
└── validations/      # Schemas Zod
```

Documentación completa de arquitectura: [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)

## Funcionalidades MVP

| Módulo | Descripción |
|--------|-------------|
| **Landing** | Página pública con propuesta de valor |
| **Auth** | Login/registro con email, Google y Apple |
| **Onboarding** | 3 pantallas: welcome, cómo funciona, perfil fiscal |
| **Dashboard** | Métricas, últimas facturas, CTA solicitar |
| **Solicitar** | Escaneo/foto/carga manual con OCR mock |
| **Billetera** | Buscar, filtrar, descargar PDF/XML, compartir |
| **Perfil** | Editar RFC, notificaciones, cerrar sesión |

## Integraciones futuras (preparadas)

- `SatProvider` — Validación RFC con SAT
- `PosProvider` — Sincronización con sistemas POS
- `OcrProvider` — IA para lectura de tickets
- `ReminderService` — Recordatorios automáticos
- `AssistantProvider` — Asistente conversacional

Ver `src/services/integrations.service.ts` y `src/types/index.ts`.

## Diseño

- Paleta: blanco, negro, grises + verde FYRA `#41D883`
- Tipografía: Inter
- Modo oscuro incluido
- Responsive (mobile-first con nav inferior)
- Inspirado en Apple, Stripe y Linear

## Licencia

Privado — © 2026 FYRA
# FYRAX
