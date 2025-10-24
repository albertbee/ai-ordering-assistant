"use client"

import type React from "react"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { AppHeader } from "@/components/app-header"
import { Camera, Grid3x3 } from "lucide-react"

export default function IntroPage() {
  const router = useRouter()
  const [isRecording, setIsRecording] = useState(false)
  const [userText, setUserText] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [showAiThinking, setShowAiThinking] = useState(false)
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const handleMouseDown = () => {
    setIsRecording(true)
    setUserText("")
    setAiResponse("")
    setShowAiThinking(false)

    const text = "我想吃火锅"
    let index = 0

    typingIntervalRef.current = setInterval(() => {
      if (index < text.length-1) {
        index++
        setUserText((prev) => prev + text[index])

      } else {
        if (typingIntervalRef.current) {
          clearInterval(typingIntervalRef.current)
        }
      }
    }, 150)
  }

  const handleMouseUp = () => {
    setIsRecording(false)

    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current)
      typingIntervalRef.current = null
    }

    setShowAiThinking(true)
    setAiResponse("oh, 想吃火锅吗？我想想....")

    setTimeout(() => {
      router.push("/thinking")
    }, 2500)
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    e.preventDefault()
    handleMouseDown()
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    e.preventDefault()
    handleMouseUp()
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden">
      <AppHeader />

      <main className="relative flex flex-1 flex-col items-center justify-between px-6 pb-6 pt-8">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-[15%] top-[12%] h-2 w-2 rotate-45 bg-yellow-400" />
          <div className="absolute right-[20%] top-[25%] h-2 w-2 rotate-45 bg-yellow-400" />
          <div className="absolute bottom-[35%] right-[15%] h-2 w-2 rotate-45 bg-yellow-400" />
          <div className="absolute bottom-[20%] left-[25%] h-2 w-2 rotate-45 bg-yellow-400" />
        </div>

        {!userText && !aiResponse ? (
          <div className="flex flex-col items-center gap-6 text-center">
            <div className="relative">
              <h1 className="text-balance text-2xl font-medium leading-relaxed tracking-tight text-foreground">
                把你的需求告诉我
                <br />
                我来帮你选择地点
              </h1>
            </div>

            <div className="relative mt-4">
              <svg
                width="300"
                height="300"
                viewBox="0 0 300 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="drop-shadow-sm"
                transform="rotate(-5)"
              >
                {/* Top-right blue chat bubble (top of Z) */}
                <rect x="30" y="40" width="250" height="55" rx="18" fill="#5B8FB9" />
                <circle cx="50" cy="67" r="7" fill="#F4C2C2" opacity="0.7" />
                <rect x="65" y="62" width="190" height="8" rx="4" fill="#F4C2C2" opacity="0.5" />
                <circle cx="265" cy="67" r="7" fill="#F4C2C2" opacity="0.7" />

                {/* Bottom-left blue chat bubble (bottom of Z) */}
                <rect x="20" y="205" width="250" height="55" rx="18" fill="#5B8FB9" />
                <circle cx="40" cy="232" r="7" fill="#F4C2C2" opacity="0.7" />
                <rect x="50" y="227" width="195" height="8" rx="4" fill="#F4C2C2" opacity="0.5" />
                <circle cx="255" cy="232" r="7" fill="#F4C2C2" opacity="0.7" />

                {/* Middle beige chat bubble (diagonal stroke of Z) */}
                <g transform="translate(150, 150) rotate(-25)">
                  <rect x="-130" y="-25" width="265" height="45" rx="20" fill="#F5F1E8"></rect>
                </g>
              </svg>
              <div className="absolute bottom-8 right-4 h-2 w-2 rotate-45 bg-yellow-400" />
            </div>

            <p className="text-balance text-lg font-medium text-foreground">
              最快给你三个
              <br />
              选择方案
            </p>
          </div>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            {userText && !showAiThinking && (
              <div className="relative">
                <div className="absolute -right-3 top-0 h-2 w-2 rotate-45 bg-yellow-400" />
                <h2 className="text-3xl font-medium text-foreground">
                  {userText}
                  {isRecording && <span className="animate-pulse">|</span>}
                </h2>
              </div>
            )}

            {showAiThinking && (
              <div className="relative">
                <div className="absolute -right-3 top-2 h-2 w-2 rotate-45 bg-yellow-400" />
                <div className="space-y-2">
                  <h2 className="text-3xl font-medium text-foreground">{aiResponse}</h2>
                </div>
              </div>
            )}
          </div>
        )}

        <div className="flex w-full items-center justify-center gap-3">
          <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted transition-colors hover:bg-muted/80">
            <Camera className="h-5 w-5 text-primary" strokeWidth={1.5} />
          </button>

          <button
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={() => {
              if (isRecording) handleMouseUp()
            }}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className={`max-w-xs flex-1 rounded-full px-8 py-3.5 text-center text-base font-medium text-primary-foreground shadow-lg transition-all hover:shadow-xl active:scale-95 ${isRecording ? "animate-pulse bg-red-500 hover:bg-red-600" : "bg-primary hover:bg-primary/90"
              }`}
          >
            {isRecording ? "录音中..." : "按住说话"}
          </button>

          <button className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted transition-colors hover:bg-muted/80">
            <Grid3x3 className="h-5 w-5 text-primary" strokeWidth={1.5} />
          </button>
        </div>
      </main>
    </div>
  )
}
