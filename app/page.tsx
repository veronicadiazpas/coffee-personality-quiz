"use client";

import { useState, useEffect } from "react";
import { questions, personalities, Personality } from "./quizData";

type Screen = "welcome" | "quiz" | "result";

interface FallingEmoji {
  id: number;
  emoji: string;
  left: number;
  delay: number;
  duration: number;
  size: number;
}

function Celebration() {
  const [emojis, setEmojis] = useState<FallingEmoji[]>([]);

  useEffect(() => {
    const emojiOptions = ["☕", "💗", "✨", "🧁", "🌸", "💫", "🎀"];
    const items: FallingEmoji[] = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      emoji: emojiOptions[Math.floor(Math.random() * emojiOptions.length)],
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 2 + Math.random() * 3,
      size: 16 + Math.random() * 20,
    }));
    setEmojis(items);
  }, []);

  return (
    <>
      <style>{`
        @keyframes emoji-fall {
          0% { transform: translateY(-10vh) rotate(0deg); opacity: 1; }
          80% { opacity: 1; }
          100% { transform: translateY(105vh) rotate(360deg); opacity: 0; }
        }
      `}</style>
      <div style={{ position: "fixed", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 50 }}>
        {emojis.map((item) => (
          <span
            key={item.id}
            style={{
              position: "absolute",
              left: `${item.left}%`,
              top: 0,
              fontSize: `${item.size}px`,
              animation: `emoji-fall ${item.duration}s ${item.delay}s linear forwards`,
            }}
          >
            {item.emoji}
          </span>
        ))}
      </div>
    </>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    if (screen === "result") {
      const timer = setTimeout(() => setShowResult(true), 50);
      return () => clearTimeout(timer);
    }
  }, [screen]);

  function handleStart() {
    setScreen("quiz");
    setCurrentQuestion(0);
    setAnswers([]);
    setShowResult(false);
  }

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function getResult(): Personality {
    const counts: Record<string, number> = {};
    for (const a of answers) {
      counts[a] = (counts[a] || 0) + 1;
    }

    let maxCount = 0;
    let winner: Personality = answers[answers.length - 1];

    for (const [personality, count] of Object.entries(counts)) {
      if (count > maxCount) {
        maxCount = count;
        winner = personality as Personality;
      } else if (count === maxCount) {
        const lastIndexCurrent = answers.lastIndexOf(winner);
        const lastIndexNew = answers.lastIndexOf(personality as Personality);
        if (lastIndexNew > lastIndexCurrent) {
          winner = personality as Personality;
        }
      }
    }

    return winner;
  }

  // Welcome Screen
  if (screen === "welcome") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-4">
        <div className="max-w-lg text-center">
          <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-cream-dark text-6xl shadow-sm">☕</div>
          <h1 className="mb-4 font-serif text-4xl font-bold text-brown-dark md:text-5xl">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="mb-8 font-sans text-lg text-brown">
            Answer 6 fun questions and we&apos;ll match you with your perfect brew.
          </p>
          <button
            onClick={handleStart}
            className="rounded-full bg-caramel px-8 py-4 font-sans text-lg font-semibold text-white shadow-md transition-all duration-200 hover:bg-brown hover:shadow-lg"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  // Question Screen
  if (screen === "quiz") {
    const q = questions[currentQuestion];

    return (
      <div className="flex min-h-screen items-center justify-center bg-cream px-4">
        <div className="w-full max-w-2xl">
          {/* Progress indicator */}
          <div className="mb-8 flex items-center justify-center gap-3">
            {questions.map((_, i) => (
              <span
                key={i}
                className={`flex h-10 w-10 items-center justify-center rounded-full text-lg transition-all duration-300 ${
                  i < currentQuestion
                    ? "bg-caramel/20 opacity-100"
                    : i === currentQuestion
                      ? "scale-110 bg-caramel/30 opacity-100 shadow-sm"
                      : "bg-tan/40 opacity-40"
                }`}
              >
                {i < currentQuestion ? "☕" : i === currentQuestion ? "💗" : "☕"}
              </span>
            ))}
          </div>

          {/* Question number */}
          <p className="mb-2 text-center font-sans text-sm font-semibold uppercase tracking-wider text-caramel">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          {/* Question text */}
          <h2 className="mb-8 text-center font-serif text-2xl font-bold text-brown-dark md:text-3xl">
            {q.question}
          </h2>

          {/* Answer options */}
          <div className="flex flex-col gap-3">
            {q.answers.map((answer, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(answer.personality)}
                className="flex items-center gap-4 rounded-3xl border-2 border-tan bg-white px-5 py-4 text-left font-sans text-base text-brown-dark shadow-sm transition-all duration-200 hover:border-caramel hover:bg-cream-dark hover:shadow-md hover:scale-[1.02] md:text-lg"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cream-dark text-2xl">{answer.emoji}</span>
                <span>{answer.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Result Screen
  const resultPersonality = getResult();
  const result = personalities[resultPersonality];

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-cream px-4">
      <Celebration />
      <div className="max-w-lg text-center">
        {/* Emoji bubble — pops in with spin */}
        <div
          className="mx-auto mb-4 flex h-28 w-28 items-center justify-center rounded-full bg-cream-dark text-6xl shadow-sm"
          style={{
            transition: "all 0.7s cubic-bezier(0.34, 1.56, 0.64, 1)",
            transitionDelay: "0.2s",
            transform: showResult ? "scale(1) rotate(0deg)" : "scale(0) rotate(-90deg)",
            opacity: showResult ? 1 : 0,
          }}
        >
          {result.emoji}
        </div>

        {/* Subtitle */}
        <p
          className="mb-2 font-sans text-sm font-semibold uppercase tracking-wider text-caramel"
          style={{
            transition: "all 0.5s ease-out",
            transitionDelay: "0.5s",
            transform: showResult ? "translateY(0)" : "translateY(20px)",
            opacity: showResult ? 1 : 0,
          }}
        >
          Your coffee personality is
        </p>

        {/* Title */}
        <h1
          className="mb-4 font-serif text-4xl font-bold text-brown-dark md:text-5xl"
          style={{
            transition: "all 0.5s ease-out",
            transitionDelay: "0.7s",
            transform: showResult ? "translateY(0)" : "translateY(20px)",
            opacity: showResult ? 1 : 0,
          }}
        >
          {result.name}!
        </h1>

        {/* Coffee card */}
        <div
          className="mb-6 rounded-2xl border-2 border-tan bg-white p-6 shadow-sm"
          style={{
            transition: "all 0.5s ease-out",
            transitionDelay: "0.9s",
            transform: showResult ? "translateY(0)" : "translateY(20px)",
            opacity: showResult ? 1 : 0,
          }}
        >
          <p className="mb-1 font-sans text-sm font-semibold uppercase tracking-wider text-caramel">
            Your coffee
          </p>
          <p className="mb-4 font-serif text-2xl font-bold text-brown-dark">
            {result.coffee}
          </p>
          <p className="font-sans text-lg italic text-brown">
            &ldquo;{result.tagline}&rdquo;
          </p>
        </div>

        {/* Button */}
        <button
          onClick={handleStart}
          className="rounded-full bg-caramel px-8 py-4 font-sans text-lg font-semibold text-white shadow-md hover:bg-brown hover:shadow-lg"
          style={{
            transition: "all 0.5s ease-out",
            transitionDelay: "1.1s",
            transform: showResult ? "translateY(0)" : "translateY(20px)",
            opacity: showResult ? 1 : 0,
          }}
        >
          Take Again
        </button>
      </div>
    </div>
  );
}
