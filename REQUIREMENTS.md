# Coffee Personality Quiz — Requirements

## Personality → Coffee Pairings (4 results)

| Personality | Coffee | Tagline |
|-------------|--------|---------|
| **Bold Adventurer** | Double Espresso | "You live for intensity" |
| **Zen Minimalist** | Black Coffee, Single Origin | "Simple. Clean. Perfect." |
| **Practical Pragmatist** | Large Drip, Whatever's Fresh | "Just make it work" |
| **Indulgent Treat** | Mocha with Whip | "Coffee is dessert" |

## Result Display

- **Single recommendation** — show only the top personality match
- Format: "You're a [Personality]! Your coffee: [Coffee]"
- Include the tagline

## Visual Style

- **Warm & Cozy** (Style 4)
- Earth tones, soft gradients, coffeehouse vibes
- Fonts: Merriweather (serif, for headings/questions) + Nunito (sans-serif, for body/options)
- Color palette: cream backgrounds (#fffbf5), warm browns (#3e2723, #5d4037), caramel accents (#d4a373), soft tan (#f5ebe0, #e8d5c4)
- Rounded corners, soft shadows
- Coffee bean progress indicator

## Images

- Skip for now — add during iteration if needed

## Icons

- Yes — emoji icons next to each answer option

## Quiz Questions (6 questions, mix of styles)

### Q1: You just won a surprise vacation. Where are you going?
- 🏔️ Patagonia — off the beaten path → Bold Adventurer
- 🧘 A quiet Japanese ryokan → Zen Minimalist
- 🏖️ Wherever has the best deal → Practical Pragmatist
- 🍫 Paris — for the pastries, obviously → Indulgent Treat

### Q2: It's movie night. You're picking:
- 🎬 A gritty documentary about extreme survival → Bold Adventurer
- 🎋 A beautifully slow Studio Ghibli film → Zen Minimalist
- ⭐ Whatever's trending on Netflix right now → Practical Pragmatist
- 🍿 A rom-com with snacks already prepared → Indulgent Treat

### Q3: You find €50 on the ground. What do you do?
- 🎲 Blow it all on something spontaneous → Bold Adventurer
- 🪴 Buy a nice plant and save the rest → Zen Minimalist
- 🏦 Straight into savings, obviously → Practical Pragmatist
- 🧁 Fancy dinner for one, no regrets → Indulgent Treat

### Q4: Your ideal Sunday morning looks like:
- 🥾 Already out hiking by 7am → Bold Adventurer
- ☕ Silence, a book, and one perfect cup → Zen Minimalist
- ✅ Knocking out the to-do list early → Practical Pragmatist
- 🥞 Pancakes in bed with zero plans → Indulgent Treat

### Q5: Pick a superpower:
- ⚡ Teleportation — see everything, go everywhere → Bold Adventurer
- 🧠 Perfect inner peace on command → Zen Minimalist
- ⏰ Time manipulation — maximum efficiency → Practical Pragmatist
- ✨ The ability to make any food appear instantly → Indulgent Treat

### Q6: Your friends would describe you as:
- 🔥 The one who's always up for anything → Bold Adventurer
- 🌊 The calm one who holds it all together → Zen Minimalist
- 🎯 The one with the plan → Practical Pragmatist
- 🎉 The one who makes everything more fun → Indulgent Treat

## Quiz Logic

- Each answer maps to one personality
- Tally up selections across all 6 questions
- The personality with the most selections wins
- If tie: pick the one selected most recently
- Display single result with personality name, coffee, and tagline

## Tech

- JavaScript / Next.js
- No images (for now)
- Responsive (mobile + desktop)
