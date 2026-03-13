"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { authClient } from "./_lib/auth-client"

export default function Home() {
    const router = useRouter()
    const { data: session, isPending } = authClient.useSession()

    useEffect(() => {
        if (!isPending && !session) {
            router.replace("/auth")
        }
    }, [session, isPending, router])

    if (isPending || !session) return null

    return (
        <div className="flex min-h-screen items-center justify-center bg-black text-white">
            <h1 className="text-2xl font-semibold">Bem-vindo, {session.user.name}</h1>
        </div>
    )
}
