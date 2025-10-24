"use client"

import { User } from "lucide-react"
import { useState } from "react"

export function AppHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      <header className="relative z-50 flex items-center justify-between px-6 py-6">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          style={{color:'#f9d8de'}}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary transition-transform hover:scale-105 active:scale-95"
        >
          <User className="h-8 w-8 text-secondary-foreground" strokeWidth={1.5} />
        </button>
        <div className="relative">
          <svg
            width="60"
            height="60"
            viewBox="0 0 60 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-primary"
          >
            <path
              d="M15 15L35 15C37 15 38 16 38 18L38 25L45 35L25 35C23 35 22 34 22 32L22 25L15 15Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </header>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm" onClick={() => setIsMenuOpen(false)}>
          <div className="flex flex-col gap-8 px-12 pt-32 text-white" onClick={(e) => e.stopPropagation()}>
            <button
              className="text-left text-3xl font-medium transition-opacity hover:opacity-80"
              onClick={() => {
                setIsMenuOpen(false)
                // Handle navigation to stories
              }}
            >
              故事
            </button>
            <button
              className="text-left text-3xl font-medium transition-opacity hover:opacity-80"
              onClick={() => {
                setIsMenuOpen(false)
                // Handle navigation to explore
              }}
            >
              探索
            </button>
            <button
              className="text-left text-3xl font-medium transition-opacity hover:opacity-80"
              onClick={() => {
                setIsMenuOpen(false)
                // Handle navigation to settings
              }}
            >
              设置
            </button>
          </div>
        </div>
      )}
    </>
  )
}
