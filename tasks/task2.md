## Task
    Create the page in https://www.figma.com/design/303BE6bm9vwvr8FWOm86eY/SmartFit?node-id=3606-2&t=r5YaXKg4yzIghLvz-4

## Requirements

    -Must create the bottom bar for navegation, as can be seen on figma, but only the home buttom must work now (The buttom of the screen itself). The others shoudnt do anything for now
    -Create it on @app/page.tsx
    -Server Component
    -Fetch data with function `getHomeData` from @app/_lib/api/\fetch_generated/index.ts
    - The other buttons also should not do anything for now
    - Create a component to render the workout days so that they can be used elsewhere. Basically the image bellow ver treino
    - The small squares you see on the top represent the days of the week, and if the user started and completed a full day it should be orange, if the user started but did not finish, it should be light orange and if the user did none it should be plain white as shown on figma. Each square refers to a day of the . on the right under the fire icon, the user must see his streak