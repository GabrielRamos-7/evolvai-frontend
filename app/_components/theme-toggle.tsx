"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

export function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => setMounted(true), [])

    const isDark = resolvedTheme === "dark"

    return (
        <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            className="flex items-center justify-between rounded-xl border border-border p-4 text-left"
        >
            <div className="flex items-center gap-2 text-muted-foreground">
                {mounted && isDark ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                <span className="text-sm font-medium text-foreground">
                    {mounted ? (isDark ? "Tema escuro" : "Tema claro") : "Tema"}
                </span>
            </div>
            {/* Track */}
            <span
                className={`relative h-6 w-11 rounded-full transition-colors ${
                    mounted && isDark ? "bg-accent-orange" : "bg-muted"
                }`}
            >
                <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-background shadow transition-transform ${
                        mounted && isDark ? "translate-x-[22px]" : "translate-x-0.5"
                    }`}
                />
            </span>
        </button>
    )
}
