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

## Architecture

This is a workout/training management app ("FIT.AI") built with Next.js App Router.

### Tech Stack

- **Next.js 16** with App Router (server components by default)
- **better-auth** for Google OAuth — session checked server-side via `authClient.getSession()`
- **Orval** generates the TypeScript API client from the backend's OpenAPI spec (`/swagger.json`)
- **shadcn/ui** (new-york style) + **Tailwind CSS v4** for UI
- **Prettier + ESLint** for formatting/linting

### Key Directories

| Path | Purpose |
|------|---------|
| `app/_lib/auth-client.ts` | better-auth client configured with `NEXT_PUBLIC_API_URL` |
| `app/_lib/fetch.ts` | Custom fetch mutator used by Orval — injects cookies, handles content types |
| `app/_lib/api/fetch_generated/` | Auto-generated API client (do not edit manually) |
| `app/auth/` | Login page + Google login button component |
| `components/ui/` | shadcn/ui components |
| `lib/utils.ts` | `cn()` Tailwind merge helper |
| `orval.config.ts` | Orval config — reads spec from `${NEXT_PUBLIC_API_URL}/swagger.json` |

### API Layer

All API calls go through the Orval-generated client in `app/_lib/api/fetch_generated/`. The custom fetch wrapper (`app/_lib/fetch.ts`) automatically:
- Prepends `NEXT_PUBLIC_API_URL` to all paths
- Forwards Next.js cookies for session-based auth
- Handles JSON, PDF, and plain text responses

When the backend adds/changes endpoints, regenerate the client with `npx orval`.

### Auth Flow

1. Unauthenticated users hit `/` → redirect to `/auth`
2. `/auth` renders the Google login button (client component)
3. Clicking triggers `authClient.signIn.social({ provider: "google" })` → OAuth redirect
4. After Google auth, user is redirected back to `NEXT_PUBLIC_BASE_URL` (home)
5. Session is validated server-side in page components using `authClient.getSession()`

### Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000   # Backend API base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3001  # This frontend's URL
```
