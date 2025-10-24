"use client"

import type React from "react"

import { useState } from "react"
import { AppHeader } from "@/components/app-header"
import { Mic, Send, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

export default function InputPage() {
  const [input, setInput] = useState("")
  const [isRecording, setIsRecording] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim()) {
      // Store the input and navigate to thinking page
      sessionStorage.setItem("userInput", input)
      router.push("/thinking")
    }
  }

  const toggleRecording = () => {
    setIsRecording(!isRecording)
    // In a real app, this would start/stop voice recording
    if (!isRecording) {
      // Simulate voice recording
      setTimeout(() => {
        setIsRecording(false)
        setInput("我想找一个适合约会的餐厅，环境要好，价格适中")
      }, 2000)
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="flex flex-1 flex-col px-6 pb-8 pt-4">
        <Link
          href="/"
          className="mb-6 flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          返回
        </Link>

        <div className="flex flex-1 flex-col">
          <div className="mb-8">
            <h1 className="text-balance text-2xl font-medium leading-relaxed text-foreground">告诉我你的需求</h1>
            <p className="mt-2 text-balance text-muted-foreground">描述你想要的场所类型、用途、预算等信息</p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-6">
            <div className="relative flex-1">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="例如：我想找一个适合朋友聚会的地方，最好有包间，人均200左右..."
                className="h-full min-h-[200px] w-full resize-none rounded-2xl border-2 border-border bg-card px-6 py-4 text-base leading-relaxed text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
              />
              {input.length > 0 && (
                <div className="absolute bottom-4 right-4 text-xs text-muted-foreground">{input.length} 字</div>
              )}
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={toggleRecording}
                className={`flex h-14 w-14 items-center justify-center rounded-2xl transition-all ${
                  isRecording
                    ? "bg-destructive text-destructive-foreground shadow-lg"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                <Mic className={`h-6 w-6 ${isRecording ? "animate-pulse" : ""}`} strokeWidth={1.5} />
              </button>

              <button
                type="submit"
                disabled={!input.trim()}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-lg font-medium text-primary-foreground shadow-lg transition-all hover:bg-primary/90 hover:shadow-xl active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary disabled:hover:shadow-lg disabled:active:scale-100"
              >
                <span>提交需求</span>
                <Send className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>
          </form>

          <div className="mt-6 rounded-xl bg-muted/50 p-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">提示：</span>
              描述越详细，推荐越精准。可以包括场景、人数、预算、位置偏好等信息。
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
