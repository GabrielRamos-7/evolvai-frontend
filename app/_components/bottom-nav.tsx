"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { House, Calendar, Sparkles, ChartNoAxesCombined, UserRound } from "lucide-react"
import { cn } from "@/lib/utils"
import { useChatDrawer } from "../_lib/use-chat-drawer"

const NAV_ITEMS = [
    { icon: House, href: "/", label: "Home", matchPrefix: "/" },
    { icon: Calendar, href: "/workouts", label: "Agenda", matchPrefix: "/workout" },
    { icon: Sparkles, href: "#", label: "AI", isCenter: true },
    { icon: ChartNoAxesCombined, href: "/stats", label: "Stats", matchPrefix: "/stats" },
    { icon: UserRound, href: "/profile", label: "Perfil", matchPrefix: "/profile" },
] as const

export function BottomNav() {
    const pathname = usePathname()
    const { openChat } = useChatDrawer()

    return (
        <nav className="pointer-events-none fixed inset-x-0 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-50 px-4">
            <div className="pointer-events-auto mx-auto flex max-w-sm items-center justify-between rounded-3xl bg-card/85 p-2 shadow-card backdrop-blur-xl">
                {NAV_ITEMS.map((item) => {
                    const isActive =
                        "matchPrefix" in item
                            ? item.matchPrefix === "/"
                                ? pathname === "/"
                                : pathname.startsWith(item.matchPrefix)
                            : false
                    const Icon = item.icon

                    if ("isCenter" in item && item.isCenter) {
                        return (
                            <button
                                key={item.label}
                                type="button"
                                onClick={openChat}
                                aria-label="Abrir assistente de IA"
                                className="flex size-12 items-center justify-center rounded-full bg-gradient-to-br from-amber-400 to-orange-500 text-stone-900 shadow-md transition-transform hover:scale-105 active:scale-95"
                            >
                                <Icon className="size-6" />
                            </button>
                        )
                    }

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                                "flex w-15 flex-col items-center gap-0.5 rounded-2xl py-2 text-[11px] font-medium transition-colors",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:text-foreground",
                            )}
                        >
                            <Icon className="size-5" />
                            {item.label}
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
