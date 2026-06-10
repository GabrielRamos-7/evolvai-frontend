import { redirect } from "next/navigation"
import { headers } from "next/headers"
import { Inter_Tight } from "next/font/google"
import { Weight, Ruler, Percent, Cake } from "lucide-react"
import { authClient } from "../_lib/auth-client"
import { getUserTrainData } from "../_lib/api/fetch_generated"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { BottomNav } from "../_components/bottom-nav"
import { ThemeToggle } from "../_components/theme-toggle"

const interTight = Inter_Tight({ subsets: ["latin"], weight: ["400", "600"] })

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
            value: trainData?.weightInGrams != null ? `${formatNumber(trainData.weightInGrams / 1000, 1)} kg` : null,
        },
        {
            icon: Ruler,
            label: "Altura",
            value: trainData?.heightInCentimeters != null ? `${formatNumber(trainData.heightInCentimeters / 100, 2)} m` : null,
        },
        {
            icon: Percent,
            label: "Gordura corporal",
            value: trainData?.bodyFatPercentage != null ? `${formatNumber(trainData.bodyFatPercentage, 1)}%` : null,
        },
        {
            icon: Cake,
            label: "Idade",
            value: trainData?.age != null ? `${trainData.age} anos` : null,
        },
    ]

    return (
        <div className={`flex min-h-screen flex-col bg-background pb-20 ${interTight.className}`}>
            <div className="flex flex-col gap-6 p-5">
                <h1 className="text-lg font-semibold text-foreground">Perfil</h1>

                {/* Identity */}
                <div className="flex flex-col items-center gap-3">
                    <Avatar className="size-24 ring-2 ring-accent-orange">
                        <AvatarImage src={user.image ?? undefined} alt={user.name ?? "Avatar"} />
                        <AvatarFallback className="text-2xl font-semibold">
                            {firstName.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col items-center gap-0.5">
                        <p className="text-xl font-semibold text-foreground">{trainData?.userName ?? user.name}</p>
                        <p className="text-sm text-muted-foreground">{user.email}</p>
                    </div>
                </div>

                {/* Metrics */}
                <div className="flex flex-col gap-3">
                    <div className="grid grid-cols-2 gap-3">
                        {metrics.map((metric) => {
                            const Icon = metric.icon
                            return (
                                <div
                                    key={metric.label}
                                    className="flex flex-col gap-2 rounded-xl border border-border p-4"
                                >
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <Icon className="h-4 w-4" />
                                        <span className="text-xs font-medium uppercase">{metric.label}</span>
                                    </div>
                                    {metric.value != null ? (
                                        <span className="text-2xl font-semibold text-foreground">{metric.value}</span>
                                    ) : (
                                        <span className="text-2xl font-semibold text-muted-foreground/40">—</span>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                    <p className="text-center text-xs text-muted-foreground">
                        Todos os dados são opcionais e privados. Converse com a IA para preenchê-los.
                    </p>
                </div>

                {/* Settings */}
                <div className="flex flex-col gap-3">
                    <ThemeToggle />
                </div>
            </div>

            <BottomNav />
        </div>
    )
}