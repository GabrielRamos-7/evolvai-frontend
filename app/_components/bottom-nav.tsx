"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { House, Calendar, Sparkles, ChartNoAxesCombined, UserRound } from "lucide-react"
import { useChatDrawer } from "../_lib/use-chat-drawer"

const NAV_ITEMS = [
    { icon: House, href: "/", label: "Home", matchPrefix: "/" },
    { icon: Calendar, href: "/workouts", label: "Agenda", matchPrefix: "/workouts" },
    { icon: Sparkles, href: "#", label: "AI", isCenter: true },
    { icon: ChartNoAxesCombined, href: "/stats", label: "Stats", matchPrefix: "/stats" },
    { icon: UserRound, href: "/profile", label: "Perfil", matchPrefix: "/profile" },
] as const

export function BottomNav() {
    const pathname = usePathname()
    const { openChat } = useChatDrawer()

    return (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-background">
            <div className="mx-auto flex max-w-[402px] items-center justify-around py-2">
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
                                aria-label={item.label}
                                className="flex flex-col items-center"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
                                    <Icon className="h-6 w-6 text-primary-foreground" />
                                </div>
                            </button>
                        )
                    }

                    return (
                        <Link
                            key={item.label}
                            href={item.href}
                            className={`flex flex-col items-center gap-0.5 p-2 ${
                                isActive ? "text-primary" : "text-muted-foreground"
                            }`}
                        >
                            <Icon className="h-6 w-6" />
                            <span className="text-[10px]">{item.label}</span>
                        </Link>
                    )
                })}
            </div>
        </nav>
    )
}
