# System Architecture — Glassy Clay Dashboard V20

## 1. Architectural Pattern: Feature-Sliced Modular Next.js (App Router)

This codebase separates **Routing**, **Feature Modules**, **Shared Design System**, **Domain Core**, and **State/Data Repositories** so each concern evolves independently without coupling UI components to data transport.

```text
src/
├── app/                  # Thin Next.js App Router pages (route composition only)
├── features/             # Domain-isolated vertical slices (dashboard, deals, inbox, etc.)
├── components/           # Shared UI primitives (ClayCard, CountUpNumber) & AppShell
├── store/                # Centralized Zustand client store with pure domain selectors
├── data/                 # Seed / Repository boundary (swap for REST / GraphQL / Prisma)
└── core/                 # Strict TypeScript domain models, formatters, nav config, motion tokens
```

## 2. Layer Responsibilities & Dependency Rules

| Layer | Responsibility | Allowed Imports |
| --- | --- | --- |
| `src/core` | Domain types (`crm.ts`), pure KPI selectors (`formatters.ts`), route config, Framer Motion spring tokens (`springs.ts`) | External libs only (no UI/store imports) |
| `src/data` | Initial fixtures / future API repository adapters | `src/core` |
| `src/store` | Reactive CRM state (`deals`, `conversations`, `contacts`, `invoices`, `tasks`, `notifications`, `toasts`) | `src/core`, `src/data` |
| `src/components` | Reusable Glass/Clay primitives + persistent AppShell (`Sidebar`, `TopBar`, `FloatingDock`) | `src/core`, `src/store` |
| `src/features/*` | Self-contained business views (`DashboardView`, `KanbanBoard`, `InboxView`, etc.) | `src/core`, `src/store`, `src/components` |
| `src/app/*` | Thin route entry points & root layout | `src/features/*`, `src/components/layout/*` |

## 3. Motion & Visual System

- **Spring Physics (`src/core/motion/springs.ts`)**: Shared Framer Motion spring configs (`stiffness: 360, damping: 24`) ensure consistent bouncy micro-interactions across cards, modals, sidebar `layoutId` active pill, and floating dock.
- **Count-Up Engine (`src/components/ui/CountUpNumber.tsx`)**: Uses `requestAnimationFrame` with quartic ease-out and `tabular-nums` so numbers animate smoothly without layout shift.
- **Mobile Stacking-Context Safety**: `AppShell` intentionally avoids `backdrop-filter` on the outer shell container so the fixed mobile drawer (`z-50`) always renders crisply above the dimmed backdrop (`z-40`).

## 4. Scaling to Production Backend

To connect a real database (PostgreSQL / Supabase / Prisma):
1. Replace `src/data/mockCrmData.ts` with `src/data/crmRepository.ts` calling Next.js Route Handlers (`src/app/api/**`) or Server Actions.
2. Hydrate `useCrmStore` from Server Component initial props in `src/app/*/page.tsx`, or adopt TanStack Query for server-cache synchronization while keeping Zustand strictly for ephemeral UI state (modals, toasts, active filters).
