"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { Sparkles } from "lucide-react"

export default function ThinkingPage() {
  const [userInput, setUserInput] = useState("")
  const [dots, setDots] = useState("")
  const router = useRouter()

  useEffect(() => {
    // Get user input from sessionStorage
    const input = sessionStorage.getItem("userInput")
    if (!input) {
      router.push("/thinking")
      return
    }
    setUserInput(input)

    // Animate dots
    const dotsInterval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."))
    }, 500)

    // Simulate AI thinking time (3 seconds) then navigate to results
    const thinkingTimeout = setTimeout(() => {
      router.push("/results")
    }, 3000)

    return () => {
      clearInterval(dotsInterval)
      clearTimeout(thinkingTimeout)
    }
  }, [router])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="flex flex-1 flex-col items-center justify-center px-6">
        <div className="flex w-full max-w-md flex-col items-center gap-8 text-center">
          {/* AI Thinking Animation */}
          <div className="relative">
            <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-primary shadow-lg">
              <Sparkles className="h-12 w-12 animate-pulse text-primary-foreground" strokeWidth={1.5} />
            </div>
          </div>

          {/* Thinking Text */}
          <div className="space-y-4">
            <h1 className="text-balance text-2xl font-medium leading-relaxed text-foreground">
              正在为你分析需求{dots}
            </h1>
            <p className="text-balance text-muted-foreground">AI 正在思考最适合你的选择</p>
          </div>

          {/* User Input Display */}
          <div className="w-full rounded-2xl border-2 border-border bg-card p-6">
            <p className="text-sm text-muted-foreground mb-2">你的需求：</p>
            <p className="text-base leading-relaxed text-foreground">{userInput}</p>
          </div>

          {/* Loading Bars */}
          <div className="flex w-full gap-2">
            <div className="h-1 flex-1 animate-pulse rounded-full bg-primary/60" style={{ animationDelay: "0ms" }} />
            <div className="h-1 flex-1 animate-pulse rounded-full bg-primary/60" style={{ animationDelay: "200ms" }} />
            <div className="h-1 flex-1 animate-pulse rounded-full bg-primary/60" style={{ animationDelay: "400ms" }} />
          </div>
        </div>
      </main>
    </div>
  )
}
