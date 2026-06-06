import { parseAsBoolean, parseAsString, useQueryStates } from "nuqs"

const chatParams = {
    chat_open: parseAsBoolean.withDefault(false),
    chat_initial_message: parseAsString,
}

export function useChatDrawer() {
    const [{ chat_open, chat_initial_message }, setChat] = useQueryStates(chatParams)

    return {
        chatOpen: chat_open,
        initialMessage: chat_initial_message,
        openChat: () => setChat({ chat_open: true }),
        openChatWith: (message: string) => setChat({ chat_open: true, chat_initial_message: message }),
        clearInitialMessage: () => setChat({ chat_initial_message: null }),
        setOpen: (open: boolean) =>
            setChat(open ? { chat_open: true } : { chat_open: false, chat_initial_message: null }),
    }
}
