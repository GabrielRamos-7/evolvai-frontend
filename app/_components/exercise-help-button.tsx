"use client"

import { CircleHelp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useChatDrawer } from "../_lib/use-chat-drawer"

export function ExerciseHelpButton({ exerciseName }: { exerciseName: string }) {
    const { openChatWith } = useChatDrawer()

    return (
        <Button
            variant="ghost"
            size="icon-lg"
            className="text-muted-foreground"
            onClick={() => openChatWith(`Como fazer ${exerciseName}?`)}
            aria-label={`Como fazer ${exerciseName}`}
        >
            <CircleHelp className="size-5" />
        </Button>
    )
}
