## Componentes

- Use componentes da biblioteca shadcn/ui o máximo possível ao criar/modificar components (veja https://ui.shadcn.com/ para a lista de componentes disponíveis).
- Quando necessário, crie componentes e funções reutilizáveis para reduzir a duplicidade de código.
- **NUNCA** crie mais de um componente no mesmo arquivo. Cada componente deve ter seu próprio arquivo.
- Antes de criar um novo componente, **SEMPRE** use Context7 para verificar se já existe um componente do shadcn/ui que possa ser utilizado. Caso exista, instale-o.
## Formulários

- SEMPRE use Zod para validação de formulários.
- Sempre use React Hook Form para criação e validação de formulários. SEMPRE use o componente @components/ui/form.tsx para criar formulários.
- **Atenção:** `react-hook-form`, `@hookform/resolvers`, `zod` e o componente `form` do shadcn/ui ainda **não estão instalados**. Antes de criar o primeiro formulário, instale-os (`npm i react-hook-form @hookform/resolvers zod` e `npx shadcn@latest add form`).

Exemplo de formulário:

```tsx
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
});

export function ProfileForm() {
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="shadcn" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">Submit</Button>
      </form>
    </Form>
  );
}
```

## Estilização

- **SEMPRE** veja os componentes que podem ser reutilizados em `@/components/ui/` e `@/app/_components/` antes de criar novos.

## Autenticação

- **NUNCA** use middleware para verificação de autenticação. **SEMPRE** faça a verificação de sessão no server-side, na própria página (Server Component), usando `authClient.getSession()` e repassando **apenas** o header `cookie`:

  ```tsx
  import { headers } from "next/headers";
  import { redirect } from "next/navigation";
  import { authClient } from "@/app/_lib/auth-client";

  const session = await authClient.getSession({
    fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
  });

  if (!session.data?.user) redirect("/auth");
  ```
- Páginas protegidas devem redirecionar para `/auth` caso o usuário não esteja logado.
- A página de login (`/auth`) deve redirecionar para `/` caso o usuário já esteja logado.

## Imagens

- **SEMPRE** use o componente `Image` do Next para renderizar imagens.