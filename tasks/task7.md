## Task

    Create the chatbot using the '/ai' route of the api. Do not use Orval
## Requisites

    - Use vercer ai SDK
    ```tsx
    const {messages,sendMessage,status} = useChat({
        transport: new DefaultChatTransport({
            api: `${process.env.NEXT_PUBLIC_API_URL}/ai,
            credentials: "include"
        }),
    });
    ```
    - The chat shouldn't occupy the whole screen
    - Store the openin state of the chat on the URL and a starting message that will be sent automatically with the nuqs package. Example: localhost:3000?chat_open=true$chat_initial_message=message 
    - Open the chatbot when use presses the middle bottom nav with icon Sparkles
    - Open the chatbot when "?" is pressed on the app\workout\[workoutPlanId]\[workoutDayId], use nuqs
    - Use the streamdown package to format the messages of the chatbot
    - Show suggested messages in the chat if there are no messages, like "Criar plano de treino","Atual plano de treino"


