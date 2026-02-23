export type Personality =
  | "Bold Adventurer"
  | "Zen Minimalist"
  | "Practical Pragmatist"
  | "Indulgent Treat";

export interface PersonalityResult {
  name: Personality;
  coffee: string;
  tagline: string;
  emoji: string;
}

export interface AnswerOption {
  emoji: string;
  text: string;
  personality: Personality;
}

export interface Question {
  question: string;
  answers: AnswerOption[];
}

export const personalities: Record<Personality, PersonalityResult> = {
  "Bold Adventurer": {
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity",
    emoji: "🌋",
  },
  "Zen Minimalist": {
    name: "Zen Minimalist",
    coffee: "Black Coffee, Single Origin",
    tagline: "Simple. Clean. Perfect.",
    emoji: "🌸",
  },
  "Practical Pragmatist": {
    name: "Practical Pragmatist",
    coffee: "Large Drip, Whatever's Fresh",
    tagline: "Just make it work",
    emoji: "🍵",
  },
  "Indulgent Treat": {
    name: "Indulgent Treat",
    coffee: "Mocha with Whip",
    tagline: "Coffee is dessert",
    emoji: "🧁",
  },
};

export const questions: Question[] = [
  {
    question: "You just won a surprise vacation. Where are you going?",
    answers: [
      { emoji: "🗻", text: "Patagonia — off the beaten path", personality: "Bold Adventurer" },
      { emoji: "🎐", text: "A quiet Japanese ryokan", personality: "Zen Minimalist" },
      { emoji: "🌴", text: "Wherever has the best deal", personality: "Practical Pragmatist" },
      { emoji: "🥐", text: "Paris — for the pastries, obviously", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "It's movie night. You're picking:",
    answers: [
      { emoji: "🎥", text: "A gritty documentary about extreme survival", personality: "Bold Adventurer" },
      { emoji: "🌿", text: "A beautifully slow Studio Ghibli film", personality: "Zen Minimalist" },
      { emoji: "📺", text: "Whatever's trending on Netflix right now", personality: "Practical Pragmatist" },
      { emoji: "🍰", text: "A rom-com with snacks already prepared", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "You find €50 on the ground. What do you do?",
    answers: [
      { emoji: "🎪", text: "Blow it all on something spontaneous", personality: "Bold Adventurer" },
      { emoji: "🌱", text: "Buy a nice plant and save the rest", personality: "Zen Minimalist" },
      { emoji: "🐷", text: "Straight into savings, obviously", personality: "Practical Pragmatist" },
      { emoji: "🍩", text: "Fancy dinner for one, no regrets", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your ideal Sunday morning looks like:",
    answers: [
      { emoji: "🌄", text: "Already out hiking by 7am", personality: "Bold Adventurer" },
      { emoji: "☕", text: "Silence, a book, and one perfect cup", personality: "Zen Minimalist" },
      { emoji: "📋", text: "Knocking out the to-do list early", personality: "Practical Pragmatist" },
      { emoji: "🥞", text: "Pancakes in bed with zero plans", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Pick a superpower:",
    answers: [
      { emoji: "💫", text: "Teleportation — see everything, go everywhere", personality: "Bold Adventurer" },
      { emoji: "🕊️", text: "Perfect inner peace on command", personality: "Zen Minimalist" },
      { emoji: "⏳", text: "Time manipulation — maximum efficiency", personality: "Practical Pragmatist" },
      { emoji: "✨", text: "The ability to make any food appear instantly", personality: "Indulgent Treat" },
    ],
  },
  {
    question: "Your friends would describe you as:",
    answers: [
      { emoji: "🦁", text: "The one who's always up for anything", personality: "Bold Adventurer" },
      { emoji: "🌙", text: "The calm one who holds it all together", personality: "Zen Minimalist" },
      { emoji: "🗓️", text: "The one with the plan", personality: "Practical Pragmatist" },
      { emoji: "🎀", text: "The one who makes everything more fun", personality: "Indulgent Treat" },
    ],
  },
];
