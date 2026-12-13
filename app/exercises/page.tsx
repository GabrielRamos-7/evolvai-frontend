import { headers } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { authClient } from "@/app/_lib/auth-client"
import { listExercises } from "@/app/_lib/api/fetch_generated"
import { BottomNav } from "@/app/_components/bottom-nav"
import { ExerciseLibraryManager } from "@/app/_components/exercise-library-manager"

export default async function ExercisesPage() {
    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const response = await listExercises()
    const exercises = response.status === 200 ? response.data : null

    return (
        <div className="flex min-h-screen flex-col bg-background pb-40">
            <div className="flex items-center gap-4 p-5 pb-3">
                <Link href="/" aria-label="Voltar">
                    <ChevronLeft className="h-6 w-6 text-foreground" />
                </Link>
                <div className="flex flex-col">
                    <h1 className="text-lg font-semibold text-foreground">Exercícios</h1>
                    {exercises && (
                        <span className="text-xs text-muted-foreground">{exercises.length} na sua lista</span>
                    )}
                </div>
            </div>

            <div className="px-5">
                {exercises ? (
                    <ExerciseLibraryManager exercises={exercises} />
                ) : (
                    <p className="py-10 text-center text-sm text-muted-foreground">
                        Não foi possível carregar seus exercícios.
                    </p>
                )}
            </div>

            <BottomNav />
        </div>
    )
}
