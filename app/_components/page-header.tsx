import type { ReactNode } from "react"
import Link from "next/link"
import { ChevronLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

interface PageHeaderProps {
    title: string
    subtitle?: string
    backHref?: string
    action?: ReactNode
}

export function PageHeader({ title, subtitle, backHref, action }: PageHeaderProps) {
    return (
        <header className="flex min-h-11 items-center gap-3">
            {backHref && (
                <Button asChild variant="outline" size="icon-lg">
                    <Link href={backHref} aria-label="Voltar">
                        <ChevronLeft className="size-5" />
                    </Link>
                </Button>
            )}
            <div className="min-w-0 flex-1">
                <h1 className="truncate text-2xl font-semibold tracking-tight">{title}</h1>
                {/* One step darker than muted text: this sits on the canvas, not on a card. */}
                {subtitle && <p className="truncate text-sm text-stone-600 dark:text-stone-400">{subtitle}</p>}
            </div>
            {action}
        </header>
    )
}
