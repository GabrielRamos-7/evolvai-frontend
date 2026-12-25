"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useChat } from "@ai-sdk/react"
import { DefaultChatTransport, type UIMessage } from "ai"
import { Dialog } from "radix-ui"
import { Streamdown } from "streamdown"
import { Sparkles, X, Send, Loader2, Check } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { IconTile } from "./icon-tile"
import { cn } from "@/lib/utils"
import { useChatDrawer } from "../_lib/use-chat-drawer"

const SUGGESTIONS = ["Criar plano de treino", "Atual plano de treino"] as const

const TOOL_LABELS: Record<string, string> = {
    "tool-getUserTrainData": "Consultando seus dados...",
    "tool-updateUserTrainData": "Salvando seus dados...",
    "tool-getWorkoutPlans": "Buscando seus planos...",
    "tool-createWorkoutPlan": "Montando seu plano de treino...",
    "tool-updateWorkoutPlan": "Atualizando seu plano...",
    "tool-createWorkoutExercise": "Adicionando o exercício...",
    "tool-updateWorkoutExercise": "Atualizando o exercício...",
}

function ToolStatus({ type, state }: { type: string; state?: string }) {
    const label = TOOL_LABELS[type] ?? "Trabalhando..."
    const done = state === "output-available"
    return (
        <div className="flex w-fit items-center gap-1.5 rounded-full bg-tile px-2.5 py-1 text-xs font-medium text-muted-foreground ring-1 ring-border">
            {done ? <Check className="size-3 text-emerald-600 dark:text-emerald-400" /> : <Loader2 className="h-3 w-3 animate-spin" />}
            <span>{label}</span>
        </div>
    )
}

function ChatMessage({ message }: { message: UIMessage }) {
    const isUser = message.role === "user"

    const toolParts = message.parts.filter((p) => p.type.startsWith("tool-"))
    const textParts = message.parts.filter((p) => p.type === "text")

    return (
        <div className="flex flex-col gap-1.5">
            {toolParts.length > 0 && !isUser && (
                <div className="flex flex-col gap-1">
                    {toolParts.map((part, i) => (
                        <ToolStatus key={i} type={part.type} state={"state" in part ? part.state : undefined} />
                    ))}
                </div>
            )}
            {textParts.length > 0 && (
                <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
                    <div
                        className={cn(
                            "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm",
                            isUser
                                ? "rounded-br-sm bg-primary text-primary-foreground"
                                : "rounded-bl-sm bg-tile text-foreground ring-1 ring-border"
                        )}
                    >
                        {textParts.map((part, i) =>
                            isUser ? (
                                <span key={i}>{"text" in part ? part.text : ""}</span>
                            ) : (
                                <Streamdown key={i}>{"text" in part ? part.text : ""}</Streamdown>
                            )
                        )}
                    </div>
                </div>
            )}
        </div>
    )
}

export function ChatDrawer() {
    const { chatOpen, initialMessage, clearInitialMessage, setOpen } = useChatDrawer()

    const transport = useMemo(
        () =>
            new DefaultChatTransport({
                api: `${process.env.NEXT_PUBLIC_API_URL}/ai`,
                credentials: "include",
            }),
        []
    )

    const { messages, sendMessage, status, error } = useChat({ transport })

    const [input, setInput] = useState("")
    const canSend = input.trim().length > 0 && status !== "streaming" && status !== "submitted"

    const bottomRef = useRef<HTMLDivElement>(null)
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" })
    }, [messages, status])

    // Auto-send the initial message exactly once when opened with one.
    const sentRef = useRef(false)
    useEffect(() => {
        if (!chatOpen || !initialMessage || sentRef.current) return
        sentRef.current = true
        sendMessage({ text: initialMessage })
        clearInitialMessage()
    }, [chatOpen, initialMessage, sendMessage, clearInitialMessage])
    useEffect(() => {
        if (!initialMessage) sentRef.current = false
    }, [initialMessage])

    function handleSubmit(e: React.FormEvent) {
        e.preventDefault()
        if (!canSend) return
        sendMessage({ text: input })
        setInput("")
    }

    return (
        <Dialog.Root open={chatOpen} onOpenChange={setOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-[60] bg-stone-950/50 backdrop-blur-[2px] data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
                <Dialog.Content
                    className="fixed inset-x-0 bottom-0 z-[70] mx-auto flex h-[85vh] w-full max-w-lg flex-col rounded-t-3xl bg-card shadow-media outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-border px-5 py-4">
                        <Dialog.Title className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                            <IconTile icon={Sparkles} tone="amber" />
                            Assistente
                        </Dialog.Title>
                        <Dialog.Description className="sr-only">
                            Chat com o personal trainer virtual
                        </Dialog.Description>
                        <Dialog.Close asChild>
                            <Button variant="ghost" size="icon-lg" className="text-muted-foreground" aria-label="Fechar">
                                <X className="size-5" />
                            </Button>
                        </Dialog.Close>
                    </div>

                    {/* Messages */}
                    <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
                        {messages.length === 0 ? (
                            <div className="mt-auto flex flex-col gap-3 pb-2">
                                <div className="flex justify-start">
                                    <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-tile px-4 py-2.5 ring-1 ring-border text-sm text-foreground">
                                        Vamos organizar seu treino? 💪
                                    </div>
                                </div>
                                <div className="flex flex-wrap justify-center gap-2">
                                    {SUGGESTIONS.map((s) => (
                                        <button
                                            key={s}
                                            type="button"
                                            onClick={() => sendMessage({ text: s })}
                                            className="rounded-xl border border-border bg-tile px-3.5 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            messages.map((message) => <ChatMessage key={message.id} message={message} />)
                        )}
                        {status === "submitted" && (
                            <div className="flex justify-start">
                                <div className="flex items-center gap-2 rounded-2xl rounded-bl-sm bg-tile px-4 py-2.5 ring-1 ring-border text-sm text-muted-foreground">
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                </div>
                            </div>
                        )}
                        {error && (
                            <div className="flex justify-start">
                                <div className="rounded-2xl rounded-bl-sm border border-destructive/30 bg-destructive/10 px-4 py-2.5 text-sm text-destructive">
                                    Ocorreu um erro ao falar com o assistente. Tente novamente.
                                </div>
                            </div>
                        )}
                        <div ref={bottomRef} />
                    </div>

                    {/* Input */}
                    <form
                        onSubmit={handleSubmit}
                        className="flex items-center gap-2 border-t border-border px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
                    >
                        <Input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Pergunte algo..."
                            className="flex-1"
                        />
                        <Button
                            type="submit"
                            size="icon"
                            disabled={!canSend}
                            aria-label="Enviar"
                            className="size-11"
                        >
                            <Send className="h-4 w-4" />
                        </Button>
                    </form>
                </Dialog.Content>
            </Dialog.Portal>
        </Dialog.Root>
    )
}
