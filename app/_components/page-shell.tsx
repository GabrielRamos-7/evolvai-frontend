import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { BottomNav } from "./bottom-nav"

interface PageShellProps {
    children: ReactNode
    className?: string
    // Hidden while a screen shows its own fixed action bar.
    showNav?: boolean
}

// The stone canvas every signed-in page sits on, with room for the floating nav.
export function PageShell({ children, className, showNav = true }: PageShellProps) {
    return (
        <div className="min-h-screen">
            <main className={cn("mx-auto flex w-full max-w-lg flex-col gap-4 px-4 pt-5 pb-32", className)}>
                {children}
            </main>
            {showNav && <BottomNav />}
        </div>
    )
}
