"use client"

import { CircleHelp } from "lucide-react"
import { useChatDrawer } from "../_lib/use-chat-drawer"

export function ExerciseHelpButton({ exerciseName }: { exerciseName: string }) {
    const { openChatWith } = useChatDrawer()

    return (
        <button
            type="button"
            onClick={() => openChatWith(`Como fazer ${exerciseName}?`)}
            aria-label={`Como fazer ${exerciseName}`}
        >
            <CircleHelp className="h-5 w-5 text-muted-foreground" />
        </button>
    )
}
