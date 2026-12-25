import type { ReactNode } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"

interface PhotoCardProps {
    src?: string
    alt?: string
    // Remote covers can come from any host, so they skip the image optimizer.
    unoptimized?: boolean
    priority?: boolean
    className?: string
    imageClassName?: string
    children: ReactNode
}

// Ink media card: photo, scrim that lifts the copy off it, and content on top.
export function PhotoCard({ src, alt = "", unoptimized, priority, className, imageClassName, children }: PhotoCardProps) {
    return (
        <article
            className={cn("group relative h-52 overflow-hidden rounded-3xl bg-stone-900 text-white shadow-media", className)}
        >
            {src ? (
                <Image
                    src={src}
                    alt={alt}
                    fill
                    sizes="(max-width: 512px) 100vw, 512px"
                    unoptimized={unoptimized}
                    priority={priority}
                    className={cn(
                        "object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
                        imageClassName,
                    )}
                />
            ) : (
                <div className="absolute inset-0 bg-gradient-to-tr from-stone-900 via-stone-800 to-stone-600" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/85 via-stone-900/30 to-stone-900/10" />
            <div className="absolute inset-0 flex flex-col justify-between p-5">{children}</div>
        </article>
    )
}
