import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { Inter_Tight } from "next/font/google"
import Image from "next/image"
import { authClient } from "../_lib/auth-client"
import { GoogleLoginButton } from "./_components/google-login-button"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

export default async function AuthPage() {
    const session = await authClient.getSession({
        fetchOptions: { headers: await headers() }
    })

    if (session.data?.user) redirect("/")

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
                    <GoogleLoginButton />
                </div>
                <p className="text-[12px] text-primary-foreground/70 leading-[1.4] text-center">
                    Ao continuar, você concorda com os Termos de Serviço e a Política de Privacidade do FIT.AI.
                </p>
            </div>
        </div>
    )
}
