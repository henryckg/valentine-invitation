import { ValentineQuestion } from "@/components/valentine-question"

export default function Page() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-background overflow-hidden">
      <div className="relative">
        {/* Floating hearts background */}
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
          {["💕", "❤️", "💖", "💗", "💘", "💝"].map((heart, i) => (
            <span
              key={i}
              className="absolute text-2xl opacity-20 animate-pulse"
              style={{
                top: `${10 + i * 15}%`,
                left: `${5 + i * 16}%`,
                animationDelay: `${i * 0.3}s`,
              }}
            >
              {heart}
            </span>
          ))}
        </div>
        <ValentineQuestion />
      </div>
    </main>
  )
}
