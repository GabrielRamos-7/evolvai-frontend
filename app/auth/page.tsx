"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { Inter_Tight } from "next/font/google"
import Image from "next/image"
import { authClient } from "../_lib/auth-client"
import { Button } from "@/components/ui/button"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

export default function AuthPage() {
    const router = useRouter()
    const { data: session, isPending } = authClient.useSession()

    useEffect(() => {
        if (!isPending && session) {
            router.replace("/")
        }
    }, [session, isPending, router])

    async function handleGoogleLogin() {
        const { error } = await authClient.signIn.social({
            provider: "google",
            callbackURL: `${process.env.NEXT_PUBLIC_BASE_URL}`,
        })
        if (error) console.error(error)
    }

    if (isPending) return null

    return (
        <div className={`relative h-screen w-full overflow-hidden bg-foreground ${interTight.className}`}>
            {/* Background image */}
            <div className="absolute inset-0">
                <Image
                    src="/login-bg.jpg"
                    alt=""
                    fill
                    className="object-cover object-center"
                    priority
                />
            </div>

            {/* FIT.AI Logo */}
            <div className="absolute left-1/2 top-12 -translate-x-1/2 z-10">
                <Image src="/fit-ai-logo.svg" alt="FIT.AI" width={85} height={38} unoptimized />
            </div>

            {/* Bottom panel */}
            <div className="absolute bottom-0 left-1/2 w-full max-w-[402px] -translate-x-1/2 rounded-t-[20px] bg-primary px-5 pb-5 pt-10 flex flex-col gap-[60px] items-center z-10">
                <div className="flex flex-col gap-6 items-center w-full">
                    <p className="text-[20px] font-semibold leading-[1.05] text-primary-foreground text-center">
                        O app que vai transformar a forma como você treina.
                    </p>
                    <Button
                        onClick={handleGoogleLogin}
                        variant="secondary"
                        className="rounded-full px-6 h-[38px] gap-2"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        <span className="text-[14px] font-semibold text-secondary-foreground leading-none whitespace-nowrap">
                            Fazer login com Google
                        </span>
                    </Button>
                </div>
                <p className="text-[12px] text-primary-foreground/70 leading-[1.4] text-center">
                    Ao continuar, você concorda com os Termos de Serviço e a Política de Privacidade do FIT.AI.
                </p>
            </div>
        </div>
    )
}
