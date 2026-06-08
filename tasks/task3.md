## Task
    Create the page in https://www.figma.com/design/303BE6bm9vwvr8FWOm86eY/SmartFit?node-id=3606-679&t=r5YaXKg4yzIghLvz-4

## Requirements

    - When clicking the workout-day-component, user must be redirected to this new page. 
    - It must show the same card, and under it all the exercises of the day. For this you should use orval getWorkoutDay
    - arrow on top left returns to home
    - If user already has a workout session in progress there will be a button on the bottom to finish it, "Marcar como concluido" as shown on the first desing. But if the has not started it yet, then it should look like this https://www.figma.com/design/303BE6bm9vwvr8FWOm86eY/SmartFit?node-id=3606-808&t=r5YaXKg4yzIghLvz-4 The button on the top of the card if the user has not started a session should use the function startWorkoutSession to start one and then the page should update and place a button on the bottom so he can finish it, like on the first design of this prompt, you can use revalidatePath of next
    - for now this does nothing https://www.figma.com/design/303BE6bm9vwvr8FWOm86eY/SmartFit?node-id=3606-841&t=r5YaXKg4yzIghLvz-4
    - The agend on @app\_components\bottom-nav.tsx should lead to this page. the Home should lead to home page
    - page should not be a client component, only required elements
    - if a workout day has a completed session, show a ghost button, like "Concluido".  