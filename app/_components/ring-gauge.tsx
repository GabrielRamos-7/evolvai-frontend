import type { CSSProperties } from "react"

interface RingGaugeProps {
    value: number // 0..1
    text: string
    caption: string
}

// The design system's gradient ring, filled up to `value`.
export function RingGauge({ value, text, caption }: RingGaugeProps) {
    const clamped = Math.min(Math.max(value, 0), 1)

    return (
        <div
            className="relative size-24 animate-ring-sweep rounded-full"
            style={
                {
                    "--ring-value": clamped,
                    background:
                        "conic-gradient(#fb7185, #fdba74 calc(var(--ring-value) * 0.5turn), #fbbf24 calc(var(--ring-value) * 1turn), var(--muted) 0)",
                } as CSSProperties
            }
        >
            <div className="absolute inset-1.5 flex flex-col items-center justify-center rounded-full bg-card">
                <p className="text-xl font-semibold tracking-tight tabular-nums">{text}</p>
                <p className="text-xs text-muted-foreground">{caption}</p>
            </div>
        </div>
    )
}
