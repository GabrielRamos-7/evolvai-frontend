import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { Weight, Ruler, Percent, Cake } from "lucide-react"
import { authClient } from "../_lib/auth-client"
import { getUserTrainData } from "../_lib/api/fetch_generated"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Metric } from "../_components/metric"
import { PageHeader } from "../_components/page-header"
import { PageShell } from "../_components/page-shell"
import { StatCard } from "../_components/stat-card"
import { ThemeToggle } from "../_components/theme-toggle"

function formatNumber(value: number, fractionDigits: number): string {
    return value.toLocaleString("pt-BR", {
        minimumFractionDigits: 0,
        maximumFractionDigits: fractionDigits,
    })
}

export default async function ProfilePage() {
    const session = await authClient.getSession({
        fetchOptions: { headers: { cookie: (await headers()).get("cookie") ?? "" } },
    })

    if (!session.data?.user) redirect("/auth")

    const user = session.data.user
    const firstName = user.name?.split(" ")[0] ?? ""

    const trainDataResponse = await getUserTrainData()
    const trainData = trainDataResponse.status === 200 ? trainDataResponse.data : null

    const metrics = [
        {
            icon: Weight,
            label: "Peso",
            iconClassName: "text-blue-600 dark:text-blue-400",
            unit: "kg",
            value: trainData?.weightInGrams != null ? formatNumber(trainData.weightInGrams / 1000, 1) : null,
        },
        {
            icon: Ruler,
            label: "Altura",
            iconClassName: "text-indigo-600 dark:text-indigo-400",
            unit: "m",
            value: trainData?.heightInCentimeters != null ? formatNumber(trainData.heightInCentimeters / 100, 2) : null,
        },
        {
            icon: Percent,
            label: "Gordura",
            iconClassName: "text-rose-500",
            unit: "%",
            value: trainData?.bodyFatPercentage != null ? formatNumber(trainData.bodyFatPercentage, 1) : null,
        },
        {
            icon: Cake,
            label: "Idade",
            iconClassName: "text-yellow-600 dark:text-yellow-400",
            unit: "anos",
            value: trainData?.age != null ? `${trainData.age}` : null,
        },
    ]

    return (
        <PageShell>
            <PageHeader title="Perfil" />

            <Card className="animate-rise items-center gap-3 px-5 text-center">
                <div className="rounded-full bg-gradient-to-br from-rose-400 via-orange-300 to-amber-400 p-2">
                    <Avatar className="size-24 ring-4 ring-card">
                        <AvatarImage src={user.image ?? undefined} alt={user.name ?? "Avatar"} />
                        <AvatarFallback className="text-2xl font-semibold">
                            {firstName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                </div>
                <div className="max-w-full">
                    <p className="text-xl font-semibold tracking-tight">{trainData?.userName ?? user.name}</p>
                    <p className="truncate text-sm text-muted-foreground">{user.email}</p>
                </div>
            </Card>

            <div className="grid grid-cols-2 gap-4">
                {metrics.map((metric) => (
                    <StatCard
                        key={metric.label}
                        label={metric.label}
                        icon={metric.icon}
                        iconClassName={metric.iconClassName}
                        className="[animation-delay:80ms]"
                    >
                        <Metric value={metric.value} unit={metric.unit} />
                    </StatCard>
                ))}
            </div>
            <p className="px-4 text-center text-xs text-stone-600 dark:text-stone-400">
                Todos os dados são opcionais e privados. Converse com a IA para preenchê-los.
            </p>

            <ThemeToggle />
        </PageShell>
    )
}
