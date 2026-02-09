"use client"

import { useState } from "react"

const messages = [
  "🌼 ¿Quieres ser mi Valentine? 🌼",
  "¿Estás segura?",
  "¿De verdad?",
  "Piénsalo bien...",
  "¿Última oportunidad?",
  "Es sin ningún compromiso",
  "Anda... La pasaremos genial",
  "¡Porfa di que sí!",
  "😭😭😭",
  "¿Ahora sí?",
  "Me niego a un 'No'",
]

export function ValentineQuestion() {
  const [noCount, setNoCount] = useState(0)
  const [accepted, setAccepted] = useState(false)

  const yesScale = 1 + noCount * 0.4
  const noButtonText = messages[Math.min(noCount, messages.length - 1)]

  const handleYes = async () => {
    setAccepted(true)
    try {
      await fetch("/api/send-notification", { method: "POST" })
    } catch (error) {
      console.error("Error sending notification:", error)
    }
  }

  if (accepted) {
    return (
      <div className="flex flex-col items-center gap-6 animate-in fade-in zoom-in duration-500">
        <iframe src="https://giphy.com/embed/jpqwTJ25fA9HzdeS8Z" width="480" height="480"   className="giphy-embed" allowFullScreen></iframe>
        <div className="text-7xl sm:text-8xl animate-bounce mt-12">💖</div>
        <h1 className="text-3xl sm:text-5xl font-bold text-primary text-center text-balance">
          {"¡Sabía que dirías que sí!"}
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground text-center">
          {"¿Viste? No era tan difícil"}
        </p>
        <div className="flex gap-2 text-4xl mt-4">
          <span className="animate-pulse">💜❤️</span>
          <span className="animate-pulse delay-100">💕</span>
          <span className="animate-pulse delay-200">💖</span>
          <span className="animate-pulse delay-300">💗</span>
          <span className="animate-pulse delay-400">❤️</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center gap-8">
      <div className="text-6xl sm:text-7xl"></div>
      <h1 className="text-3xl sm:text-5xl font-bold text-foreground text-center text-balance">
        {noButtonText}
      </h1>
      <div className="flex flex-wrap items-center justify-center gap-4 mt-4">
        <button
          type="button"
          onClick={handleYes}
          className="rounded-xl bg-primary text-primary-foreground font-bold shadow-lg hover:opacity-90 transition-all duration-300 cursor-pointer"
          style={{
            fontSize: `${Math.max(18, 18 * yesScale)}px`,
            padding: `${Math.max(12, 12 * yesScale)}px ${Math.max(32, 32 * yesScale)}px`,
          }}
        >
          {"¡Sí!"} 💜
        </button>
        <button
          type="button"
          onClick={() => setNoCount(noCount + 1)}
          className="rounded-xl bg-muted text-muted-foreground font-semibold px-8 py-3 hover:bg-muted/80 transition-colors cursor-pointer text-base"
        >
          {"No"}
        </button>
      </div>
    </div>
  )
}
