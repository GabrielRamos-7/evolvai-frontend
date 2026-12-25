# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# Development
npm run dev        # Start dev server on port 3001

# Build & Production
npm run build
npm run start

# Code Quality
npm run lint       # ESLint

# API Client Generation
npx orval          # Regenerate TypeScript API client from OpenAPI spec
                   # Requires backend running at NEXT_PUBLIC_API_URL
```

There is no test setup.

## Architecture

**Evolv** — a workout management app with an AI personal trainer, built with Next.js App Router. The backend is the sibling repo `../gestao-treinos-api` (Fastify). UI copy is in Portuguese (pt-BR).

### Tech Stack

- **Next.js 16** with App Router (server components by default), **React 19**
- **better-auth** for Google OAuth — session checked server-side in each page
- **Orval** generates the TypeScript API client from the backend's OpenAPI spec (`/swagger.json`)
- **Vercel AI SDK** (`@ai-sdk/react` `useChat`) + **streamdown** for the streaming AI chat
- **nuqs** for URL query state (chat drawer open/initial message)
- **next-themes** for light/dark mode
- **shadcn/ui** (new-york style, `radix-ui`) + **Tailwind CSS v4**, `lucide-react` icons
- **dayjs** for dates
- **Prettier + ESLint** for formatting/linting

### Routes

| Route | Purpose |
|-------|---------|
| `/` | Home — today's workout, weekly consistency tracker, "Bora" button |
| `/auth` | Google login |
| `/workouts` | Active workout plan and its days (Agenda). `?edit=1` shows a button per training day to turn it into a rest day |
| `/workout/[workoutPlanId]/[workoutDayId]` | Workout day detail; start/complete session via server actions in `actions.ts`. `?edit=1` opens `WorkoutDayEditor` (rename the day, add exercises from the library / remove them) — a local draft saved in ONE `updateWorkoutDay` request (`saveWorkoutDay`); kept exercises are sent by `id` without `exerciseId` |
| `/exercises` | The user's exercise library (`ExerciseLibraryManager`): search, filter by region then muscle, create/edit in a bottom drawer, delete. Actions in `app/exercises/actions.ts`; pt-BR labels and the region→muscle map in `app/_lib/exercise-labels.ts` (mirror of the API's `muscle-regions.ts`) |
| `/stats` | Stats with monthly heatmap |
| `/profile` | User training data (weight, height, age, body fat — all optional) |

### Key Directories

| Path | Purpose |
|------|---------|
| `app/_components/` | Shared app components (bottom nav, chat drawer, heatmap, workout day card, theme toggle, etc.) |
| `app/_lib/auth-client.ts` | better-auth client configured with `NEXT_PUBLIC_API_URL` |
| `app/_lib/fetch.ts` | Custom fetch mutator used by Orval — injects cookies, handles content types |
| `app/_lib/api/fetch_generated/` | Auto-generated API client (do not edit manually) |
| `app/_lib/use-chat-drawer.ts` | nuqs hook for chat drawer state (`chat_open`, `chat_initial_message`) |
| `components/ui/` | shadcn/ui components |
| `lib/utils.ts` | `cn()` Tailwind merge helper |
| `orval.config.ts` | Orval config — reads spec from `${NEXT_PUBLIC_API_URL}/swagger.json` |
| `.claude/*.md` | Additional coding rules (Portuguese): API usage, React/components, general |

### API Layer

All REST calls go through the Orval-generated client in `app/_lib/api/fetch_generated/`. The custom fetch wrapper (`app/_lib/fetch.ts`):
- Prepends `NEXT_PUBLIC_API_URL` to all paths
- Forwards Next.js cookies (`next/headers`) for session-based auth — so it only works **server-side** (Server Components and Server Actions)
- Handles JSON, PDF, and plain text responses

Generated functions return `{ status, data }`; check `status` before using `data`. Mutations from client components go through Server Actions (see `app/workout/.../actions.ts`), which call the generated client and then `revalidatePath`.

When the backend adds/changes endpoints, regenerate the client with `npx orval`.

### Auth Flow

1. Unauthenticated users hit any page → redirect to `/auth`
2. `/auth` renders the Google login button (client component)
3. Clicking triggers `authClient.signIn.social({ provider: "google" })` → OAuth redirect
4. After Google auth, user is redirected back to `NEXT_PUBLIC_BASE_URL` (home)
5. Each page validates the session server-side, forwarding **only the cookie header**:
   ```ts
   const session = await authClient.getSession({
       fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
   })
   if (!session.data?.user) redirect("/auth")
   ```

In production, the frontend and API share a parent domain (`app.` / `api.` subdomains), and the API's `COOKIE_DOMAIN` lets the session cookie reach the frontend.

### AI Chat

`app/_components/chat-drawer.tsx` uses `useChat` with a `DefaultChatTransport` pointed at `${NEXT_PUBLIC_API_URL}/ai`. Messages render with Streamdown. Tool calls show as status chips via `TOOL_LABELS`, keyed by the backend tool names, so keep those keys in sync with `routes/ai.ts` in the API. To open the chat from anywhere, use `useChatDrawer().openChat()` / `openChatWith(message)`.

### Timezones

Server components can't see the browser's timezone, so `app/_components/timezone-sync.tsx` (mounted in the root layout) stores it in a `tz` cookie and refreshes once when it is missing or changes. `app/_lib/timezone.ts` reads it (`getUserTimeZone()`, falls back to UTC) and provides `todayIn(timeZone)`. **Never** use `dayjs()` / `new Date()` to decide what "today" is in a server component; use `todayIn(await getUserTimeZone())` and pass it down as a prop. `app/_lib/fetch.ts` forwards the timezone to the API as an `x-timezone` header on every generated-client call.

### Design System

The UI follows `design-system/oemsz26-design-system/design-system.html` (Moveflux): Inter, warm stone neutrals, ink (`primary`) actions, saturated color only on icon tints, gradients and status. Tokens live in `app/globals.css`; the dark theme is our own derivation, since the source is light-only. Prefer tokens (`bg-card`, `bg-tile` for rows inside a card, `shadow-card`, `shadow-media`) over raw colors. Building blocks in `app/_components/`: `PageShell` (every signed-in page), `PageHeader`, `PhotoCard`, `StatCard` + `Metric`, `RingGauge`, `IconTile`. Use `Badge` variants `success` / `next` / `pending` for status, and `variant="chip"` on `ToggleGroup` for filters. Entrances use `animate-rise`; never put it on an ancestor of a `fixed` element.

### Rendering

`app/layout.tsx` sets `export const dynamic = "force-dynamic"` because pages read cookies and session data per request. Static prerendering breaks the build.

### Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000   # Backend API base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3001  # This frontend's URL
```

## Git Conventions

Use **Conventional Commits** (`feat:`, `fix:`, `chore:`, `docs:`, `refactor:`), matching the API repo.

## shadcn CLI gotcha

`npx shadcn add` in this repo generates `import { cn } from "cn"` and installs an unrelated `cn` npm package. After adding a component, change the import to `@/lib/utils` and `npm uninstall cn`. Also answer **no** when it offers to overwrite `button.tsx` (it is customized).
