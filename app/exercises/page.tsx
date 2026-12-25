import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { authClient } from "@/app/_lib/auth-client"
import { listExercises } from "@/app/_lib/api/fetch_generated"
import { PageHeader } from "@/app/_components/page-header"
import { PageShell } from "@/app/_components/page-shell"
import { Card } from "@/components/ui/card"
import { ExerciseLibraryManager } from "@/app/_components/exercise-library-manager"

export default async function ExercisesPage() {
    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const response = await listExercises()
    const exercises = response.status === 200 ? response.data : null

    return (
        <PageShell className="pb-48">
            <PageHeader
                title="Exercícios"
                subtitle={exercises ? `${exercises.length} na sua lista` : undefined}
                backHref="/"
            />

            {exercises ? (
                <ExerciseLibraryManager exercises={exercises} />
            ) : (
                <Card className="items-center px-5 text-center">
                    <p className="text-sm text-muted-foreground">Não foi possível carregar seus exercícios.</p>
                </Card>
            )}
        </PageShell>
    )
}
