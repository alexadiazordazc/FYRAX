# FYRA — Arquitectura del MVP

## Visión del producto

FYRA simplifica el proceso de facturación en México centralizando datos fiscales, automatizando solicitudes y organizando CFDIs en una sola plataforma. **No reemplaza al SAT** ni emite facturas directamente; actúa como intermediario inteligente.

---

## Arquitectura técnica

```
┌─────────────────────────────────────────────────────────────┐
│                     Cliente (Next.js 15)                     │
│  App Router · React Server Components · Client Components    │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    Capa de presentación                      │
│  Pages · Layouts · Components · Hooks · Forms (RHF + Zod)   │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    Capa de aplicación                        │
│  Services · Validators · Mock adapters · Future: SAT/POS/AI  │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    Capa de datos                             │
│  Prisma ORM · Supabase Auth · PostgreSQL · RLS policies      │
└─────────────────────────────────────────────────────────────┘
```

### Principios SOLID aplicados

| Principio | Implementación |
|-----------|----------------|
| **S** — Single Responsibility | Cada service maneja un dominio (invoices, profile, auth) |
| **O** — Open/Closed | Adapters para OCR, SAT y POS extensibles sin modificar core |
| **L** — Liskov Substitution | Interfaces `InvoiceProvider`, `OcrProvider` intercambiables |
| **I** — Interface Segregation | Tipos específicos por módulo, no un mega-type |
| **D** — Dependency Inversion | Services dependen de abstracciones, no de Supabase directo |

---

## Árbol de carpetas

```
FYRA/
├── docs/
│   └── ARCHITECTURE.md          # Este documento
├── prisma/
│   ├── schema.prisma            # Modelo de datos
│   └── seed.ts                  # Datos de prueba
├── supabase/
│   └── migrations/
│       └── 001_rls_policies.sql # Políticas RLS
├── public/
│   └── images/
├── src/
│   ├── app/
│   │   ├── (marketing)/         # Landing pública
│   │   │   └── page.tsx
│   │   ├── (auth)/              # Login / registro
│   │   │   ├── login/
│   │   │   ├── register/
│   │   │   └── layout.tsx
│   │   ├── (onboarding)/        # 3 pantallas de onboarding
│   │   │   ├── welcome/
│   │   │   ├── how-it-works/
│   │   │   ├── fiscal-setup/
│   │   │   └── layout.tsx
│   │   ├── (app)/               # App autenticada
│   │   │   ├── dashboard/
│   │   │   ├── request/         # Solicitar factura (OCR)
│   │   │   ├── wallet/          # Billetera de facturas
│   │   │   ├── profile/
│   │   │   └── layout.tsx
│   │   ├── api/                 # Route handlers
│   │   ├── globals.css
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                  # shadcn/ui primitives
│   │   ├── layout/              # Nav, sidebar, mobile nav
│   │   ├── dashboard/           # Métricas, gráficas
│   │   ├── invoices/            # Tarjetas, estados, filtros
│   │   ├── onboarding/          # Slides, progress
│   │   └── shared/              # Botones, loaders, modales
│   ├── lib/
│   │   ├── supabase/            # Cliente browser/server
│   │   ├── prisma.ts            # Cliente Prisma singleton
│   │   ├── utils.ts             # cn(), formatters
│   │   └── constants.ts         # Regímenes fiscales, usos CFDI
│   ├── hooks/
│   │   ├── use-invoices.ts
│   │   └── use-fiscal-profile.ts
│   ├── services/
│   │   ├── auth.service.ts
│   │   ├── invoice.service.ts
│   │   ├── profile.service.ts
│   │   └── ocr.service.ts       # Mock → futuro AI
│   ├── types/
│   │   └── index.ts
│   ├── validations/
│   │   ├── auth.schema.ts
│   │   └── fiscal.schema.ts
│   └── data/
│       └── mock/                # Datos simulados MVP
│           ├── invoices.ts
│           ├── merchants.ts
│           └── metrics.ts
├── .env.example
├── components.json              # shadcn config
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

---

## Flujo de usuario

```
[Landing] → [Registro/Login] → [Onboarding x3] → [Perfil Fiscal] → [Dashboard]
                                                                      │
                    ┌─────────────────────────────────────────────────┤
                    │                     │                           │
              [Solicitar]            [Billetera]                 [Perfil]
                    │                     │                           │
         Escanear/Foto/Carga      Buscar/Filtrar/Descargar    Editar RFC/Notifs
                    │                     │
              OCR + Validación      PDF / XML / Compartir
                    │
         Estado: pendiente → en_proceso → facturada | error
```

### Onboarding (3 pantallas)

1. **Welcome** — Propuesta de valor: "Factura en segundos, no en horas"
2. **How it works** — 3 pasos: captura ticket → FYRA solicita → recibe en billetera
3. **Fiscal setup** — RFC, razón social, régimen, CP, correo, uso CFDI

---

## Modelo de base de datos

```mermaid
erDiagram
    User ||--o| FiscalProfile : has
    User ||--o{ Invoice : owns
    User ||--o{ Ticket : uploads
    User ||--o{ Notification : receives
    Merchant ||--o{ Invoice : issues
    Merchant ||--o{ Ticket : from
    Ticket ||--o| Invoice : generates
    InvoiceStatus ||--o{ Invoice : tracks

    User {
        uuid id PK
        string email
        string full_name
        string avatar_url
        boolean onboarding_completed
        timestamp created_at
    }

    FiscalProfile {
        uuid id PK
        uuid user_id FK
        string rfc
        string legal_name
        string tax_regime
        string postal_code
        string fiscal_email
        string cfdi_use
    }

    Merchant {
        uuid id PK
        string name
        string rfc
        string portal_url
        string logo_url
    }

    Ticket {
        uuid id PK
        uuid user_id FK
        uuid merchant_id FK
        string image_url
        json ocr_data
        decimal amount
        timestamp purchase_date
    }

    Invoice {
        uuid id PK
        uuid user_id FK
        uuid merchant_id FK
        uuid ticket_id FK
        string status
        decimal amount
        string pdf_url
        string xml_url
        string folio
        timestamp requested_at
        timestamp completed_at
    }

    Notification {
        uuid id PK
        uuid user_id FK
        string type
        string title
        string message
        boolean read
        timestamp created_at
    }
```

### Estados de factura

| Estado | Descripción |
|--------|-------------|
| `pending` | Ticket recibido, pendiente de procesar |
| `processing` | FYRA solicitando al comercio |
| `completed` | Factura emitida y disponible |
| `error` | Falló la solicitud (reintentar) |

---

## Wireframes (texto)

### Landing
```
┌────────────────────────────────────────────┐
│  FYRA                          [Iniciar]   │
├────────────────────────────────────────────┤
│                                            │
│     Simplifica tu facturación              │
│     Ahorra tiempo. Organiza tus CFDIs.     │
│                                            │
│     [Comenzar gratis]  [Ver demo]          │
│                                            │
│  ┌──────┐  ┌──────┐  ┌──────┐              │
│  │ Scan │  │ Auto │  │Wallet│              │
│  └──────┘  └──────┘  └──────┘              │
└────────────────────────────────────────────┘
```

### Dashboard
```
┌────────────────────────────────────────────┐
│ ☰ FYRA                    🔔  👤          │
├────────────────────────────────────────────┤
│ Hola, Alex 👋                              │
│                                            │
│ ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│ │ 12      │ │ 4.5 hrs │ │ $24,500 │        │
│ │Facturas │ │Ahorradas│ │Facturado│        │
│ └─────────┘ └─────────┘ └─────────┘        │
│                                            │
│ Últimas facturas                           │
│ ┌──────────────────────────────────────┐   │
│ │ 🏪 OXXO        $156   ● Completada   │   │
│ │ 🏪 Walmart   $1,240   ● En proceso   │   │
│ │ 🏪 Starbucks   $89    ● Pendiente    │   │
│ └──────────────────────────────────────┘   │
│                                            │
│ [+ Solicitar factura]                      │
└────────────────────────────────────────────┘
```

### Solicitar factura
```
┌────────────────────────────────────────────┐
│ ← Solicitar factura                        │
├────────────────────────────────────────────┤
│                                            │
│  ┌────────────────────────────────────┐    │
│  │                                    │    │
│  │     📷  Arrastra tu ticket aquí    │    │
│  │     o toma una foto                │    │
│  │                                    │    │
│  └────────────────────────────────────┘    │
│                                            │
│  [Escanear]  [Galería]  [Manual]           │
│                                            │
│  Datos detectados:                         │
│  Comercio: OXXO                            │
│  Monto: $156.00                            │
│  Fecha: 05/07/2026                         │
│                                            │
│  [Confirmar y solicitar]                   │
└────────────────────────────────────────────┘
```

### Billetera
```
┌────────────────────────────────────────────┐
│ Billetera de facturas                      │
│ 🔍 Buscar...          [Filtros ▾]          │
├────────────────────────────────────────────┤
│ ┌──────────────────────────────────────┐   │
│ │ OXXO · $156 · Jul 2026               │   │
│ │ ● Completada    [PDF] [XML] [↗]       │   │
│ └──────────────────────────────────────┘   │
│ ┌──────────────────────────────────────┐   │
│ │ Walmart · $1,240 · Jun 2026          │   │
│ │ ● En proceso                          │   │
│ └──────────────────────────────────────┘   │
└────────────────────────────────────────────┘
```

---

## Integraciones futuras (arquitectura preparada)

| Módulo | Interface | Estado MVP |
|--------|-----------|------------|
| SAT | `SatProvider.validateRfc()` | Stub |
| POS | `PosProvider.syncTransactions()` | Stub |
| OCR/AI | `OcrProvider.extractTicketData()` | Mock |
| Recordatorios | `ReminderService.schedule()` | Stub |
| Asistente | `AssistantProvider.chat()` | Stub |

---

## Paleta y tipografía

- **Primario:** `#41D883` (verde FYRA)
- **Neutros:** blanco, negro, grises (50–950)
- **Tipografía:** Inter (UI), Geist Mono (código)
- **Estilo:** Minimalista, espaciado generoso, bordes suaves, sombras sutiles
