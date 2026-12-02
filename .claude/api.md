Usamos as seguintes ferramentas para interagir com a API do projeto:

- Orval (https://orval.dev/) para gerar funções e tipos (client `fetch`, sem TanStack Query)
- Server Actions do Next.js para mutations disparadas por Client Components
- Vercel AI SDK (`@ai-sdk/react`) para o chat de IA (streaming)

O client gerado fica em `@/app/_lib/api/fetch_generated` (não edite manualmente). Ele usa o mutator `@/app/_lib/fetch.ts`, que lê os cookies via `next/headers` — por isso **só funciona no server-side** (Server Components e Server Actions).

## Regras

- **EVITE** transformar páginas inteiras em Client Components.
- **SEMPRE** faça o fetching de dados em Server Components, usando as funções de `@/app/_lib/api/fetch_generated`, e passe os dados para Client Components via props.
- **NUNCA** chame as funções de `@/app/_lib/api/fetch_generated` diretamente em Client Components.
- Para mutations disparadas por Client Components, **SEMPRE** crie uma Server Action (`"use server"`, em um arquivo `actions.ts` ao lado da página) que chama a função gerada e depois usa `revalidatePath` nas rotas afetadas. Veja `app/workout/[workoutPlanId]/[workoutDayId]/actions.ts`.
- As funções geradas retornam `{ status, data }`. **SEMPRE** verifique o `status` antes de usar `data`.
- Caso você precise de uma função que não está presente em `@/app/_lib/api/fetch_generated`, execute o comando `npx orval` (com o backend rodando em `NEXT_PUBLIC_API_URL`) para gerar os arquivos novamente. Caso a função ainda não esteja presente após a execução do comando, INTERROMPA a sua resposta e avise o usuário.
- Ao chamar o `authClient`, **NUNCA** o coloque dentro de um `try, catch`. **SEMPRE** faça o destructuring do `error` que vem do seu resultado e trate isso corretamente. Exemplo: `const { error } = await authClient.changePassword({})`
- O chat de IA (`app/_components/chat-drawer.tsx`) é a exceção: ele chama `${NEXT_PUBLIC_API_URL}/ai` diretamente do client com `useChat` + `DefaultChatTransport`, porque precisa de streaming.

## Exemplo

```tsx
// page.tsx (Server Component)
import dayjs from "dayjs";
import { getHomeData } from "@/app/_lib/api/fetch_generated";

export default async function Home() {
  const response = await getHomeData(dayjs().format("YYYY-MM-DD"));
  const homeData = response.status === 200 ? response.data : null;

  return <ClientComponent data={homeData} />;
}
```

```ts
// actions.ts (Server Action)
"use server";

import { revalidatePath } from "next/cache";
import { startWorkoutSession } from "@/app/_lib/api/fetch_generated";

export async function startSession(workoutPlanId: string, workoutDayId: string) {
  const response = await startWorkoutSession(workoutPlanId, workoutDayId);

  if (response.status !== 201) {
    return { error: true };
  }

  revalidatePath(`/workout/${workoutPlanId}/${workoutDayId}`);
  return { error: false, sessionId: response.data.userWorkoutSessionId };
}
```

```tsx
// session-buttons.tsx (Client Component)
"use client";

import { useTransition } from "react";
import { Button } from "@/components/ui/button";
import { startSession } from "./actions";

export function StartButton({ workoutPlanId, workoutDayId }: Props) {
  const [isPending, startTransition] = useTransition();

  return (
    <Button
      disabled={isPending}
      onClick={() =>
        startTransition(async () => {
          const result = await startSession(workoutPlanId, workoutDayId);
          if (result.error) {
            // trate o erro (ex: mensagem para o usuário)
          }
        })
      }
    >
      Iniciar treino
    </Button>
  );
}
```
