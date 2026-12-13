import { headers } from "next/headers";
import { listWorkoutPlans } from "../_lib/api/fetch_generated";
import { authClient } from "../_lib/auth-client";
import { redirect } from "next/navigation";
import { WorkoutDayCard } from "../_components/workout-day-card";
import Link from "next/link";
import { ChevronLeft, Trash2, Check } from "lucide-react";
import { BottomNav } from "../_components/bottom-nav";


export default async function WorkoutPlans({ searchParams }: { searchParams: Promise<{ edit?: string }> }){
    const editing = (await searchParams).edit === "1"

    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const plansResponse = await listWorkoutPlans()
    const plansData = plansResponse.status === 200 ? plansResponse.data : null
    const activePlan = plansData?.plans?.find(plan => plan.isActive)

    return (
        <div className="flex min-h-screen flex-col bg-background pb-20">
            <div className="flex items-center gap-4 p-4">
                <Link href="/">
                    <ChevronLeft className="h-6 w-6 text-foreground" />
                </Link>
                <h1 className="text-lg font-semibold text-foreground">
                    Treinos da Semana
                </h1>
                <Link
                    href={editing ? "/workouts" : "/workouts?edit=1"}
                    className="ml-auto"
                    aria-label={editing ? "Concluir edição" : "Editar dias"}
                >
                    {editing ? (
                        <Check className="h-6 w-6 text-primary" />
                    ) : (
                        <Trash2 className="h-6 w-6 text-foreground" />
                    )}
                </Link>
            </div>

            {activePlan ? (
                <div className="flex flex-col gap-1">
                    {activePlan.workoutDays.map(day => (
                        <div key={day.id} className={day.isRest ? "" : ""}>
                            <WorkoutDayCard
                            key={day.id}
                            name={day.name}
                            weekDay={day.weekDay}
                            isRest={day.isRest}
                            estimatedDurationInSeconds={day.estimatedDurationInSeconds}
                            exercisesCount={day.exercises.length}
                            coverImageUrl={day.coverImageUrl}
                            workoutPlanId={activePlan.id}
                            workoutDayId={day.id}
                            editing={editing}
                        />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-1 items-center justify-center">
                    <p className="text-sm text-muted-foreground">Nenhum plano ativo encontrado.</p>
                </div>
            )}

            <BottomNav />
        </div>
    )
}
