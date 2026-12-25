import { redirect } from "next/navigation"
import { headers } from "next/headers"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { authClient } from "../_lib/auth-client"
import { GoogleLoginButton } from "./_components/google-login-button"

export default async function AuthPage() {
    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } }
    })

    if (session.data?.user) redirect("/")

    return (
        <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-stone-900">
            <Image
                src="/gym-background.jpg"
                alt=""
                fill
                className="object-cover object-[center_20%]"
                priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/10 to-stone-900/40" />

            <div className="relative flex justify-center pt-12">
                <Image src="/text.svg" alt="Evolv" width={177} height={37} unoptimized />
            </div>

            <div className="relative mx-auto mt-auto w-full max-w-md p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
                <Card className="animate-rise gap-6 p-6">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Um dia... Ou dia um?</h1>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Seu plano de treino, com um personal trainer de IA.
                        </p>
                    </div>
                    <GoogleLoginButton />
                    <p className="text-xs text-muted-foreground">
                        Ao continuar, você concorda com os Termos de Serviço e a Política de Privacidade do Evolv.
                    </p>
                </Card>
            </div>
        </div>
    )
}
