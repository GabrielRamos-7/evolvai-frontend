"use client"

import { useSyncExternalStore } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"
import { cn } from "@/lib/utils"
import { IconTile } from "./icon-tile"

const subscribe = () => () => {}

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    // The theme is unknown on the server, so the first render stays neutral.
    const mounted = useSyncExternalStore(subscribe, () => true, () => false)
    const isDark = mounted && resolvedTheme === "dark"

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="flex w-full items-center gap-4 rounded-3xl bg-card p-5 text-left shadow-card"
        >
            <IconTile icon={isDark ? Moon : Sun} tone={isDark ? "indigo" : "amber"} />
            <span className="flex-1 font-medium">Tema escuro</span>
            <span
                className={cn("relative h-6 w-11 rounded-full transition-colors", isDark ? "bg-emerald-500" : "bg-muted")}
            >
                <span
                    className={cn(
                        "absolute top-0.5 left-0.5 size-5 rounded-full bg-white shadow transition-transform",
                        isDark && "translate-x-5",
                    )}
                />
            </span>
        </button>
    )
}
