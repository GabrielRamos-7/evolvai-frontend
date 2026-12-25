import { headers } from "next/headers";
import { listWorkoutPlans } from "../_lib/api/fetch_generated";
import { authClient } from "../_lib/auth-client";
import { redirect } from "next/navigation";
import { WorkoutDayCard } from "../_components/workout-day-card";
import Link from "next/link";
import { Trash2, Check } from "lucide-react";
import dayjs from "dayjs";
import { getUserTimeZone, todayIn } from "../_lib/timezone";
import { PageHeader } from "../_components/page-header";
import { PageShell } from "../_components/page-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Indexed by dayjs().day().
const WEEK_DAYS = ["SUNDAY", "MONDAY", "TUESDAY", "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"]


export default async function WorkoutPlans({ searchParams }: { searchParams: Promise<{ edit?: string }> }){
    const editing = (await searchParams).edit === "1"

    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const plansResponse = await listWorkoutPlans()
    const plansData = plansResponse.status === 200 ? plansResponse.data : null
    const activePlan = plansData?.plans?.find(plan => plan.isActive)
    const todayWeekDay = WEEK_DAYS[dayjs(todayIn(await getUserTimeZone())).day()]

    return (
        <PageShell>
            <PageHeader
                title="Treinos da Semana"
                subtitle={activePlan?.name}
                backHref="/"
                action={
                    <Button asChild variant={editing ? "default" : "outline"} size="icon-lg">
                        <Link
                            href={editing ? "/workouts" : "/workouts?edit=1"}
                            aria-label={editing ? "Concluir edição" : "Editar dias"}
                        >
                            {editing ? <Check className="size-5" /> : <Trash2 className="size-5" />}
                        </Link>
                    </Button>
                }
            />

            {activePlan ? (
                activePlan.workoutDays.map((day, i) => (
                    <div key={day.id} className="animate-rise" style={{ animationDelay: `${i * 50}ms` }}>
                        <WorkoutDayCard
                            name={day.name}
                            weekDay={day.weekDay}
                            isRest={day.isRest}
                            estimatedDurationInSeconds={day.estimatedDurationInSeconds}
                            exercisesCount={day.exercises.length}
                            coverImageUrl={day.coverImageUrl}
                            workoutPlanId={activePlan.id}
                            workoutDayId={day.id}
                            isToday={day.weekDay === todayWeekDay}
                            editing={editing}
                        />
                    </div>
                ))
            ) : (
                <Card className="items-center px-5 text-center">
                    <p className="text-sm text-muted-foreground">Nenhum plano ativo encontrado.</p>
                </Card>
            )}
        </PageShell>
    )
}
