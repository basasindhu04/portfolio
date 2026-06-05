"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

const GREETINGS = [
  "Hello",       // English
  "नमस्ते",       // Hindi
  "నమస్కారం",    // Telugu
  "Hola",        // Spanish
  "Bonjour",     // French
  "こんにちは",   // Japanese
  "안녕하세요",    // Korean
  "Welcome"      // Final
]

interface LoaderAnimationProps {
  onComplete: () => void
}

export function LoaderAnimation({ onComplete }: LoaderAnimationProps) {
  const [index, setIndex] = useState(0)
  const [showWelcomeMessage, setShowWelcomeMessage] = useState(false)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    if (index < GREETINGS.length - 1) {
      const timer = setTimeout(() => {
        setIndex((prev) => prev + 1)
      }, 400) // 400ms per greeting
      return () => clearTimeout(timer)
    } else {
      // Last greeting reached
      const welcomeTimer = setTimeout(() => {
        setShowWelcomeMessage(true)
      }, 600) // Hold "Welcome" a bit, then show "Welcome to Sindhu.dev"

      return () => clearTimeout(welcomeTimer)
    }
  }, [index])

  useEffect(() => {
    if (showWelcomeMessage) {
      const exitTimer = setTimeout(() => {
        setIsExiting(true)
      }, 1200) // Show "Welcome to Sindhu.dev" for 1.2s, then start exit fade

      return () => clearTimeout(exitTimer)
    }
  }, [showWelcomeMessage])

  useEffect(() => {
    if (isExiting) {
      const completeTimer = setTimeout(() => {
        onComplete()
      }, 600) // Wait for exit animation to complete
      return () => clearTimeout(completeTimer)
    }
  }, [isExiting, onComplete])

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
        >
          {/* Subtle background red glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-red-600/10 blur-[100px] pointer-events-none" />

          <div className="relative text-center px-4">
            <AnimatePresence mode="wait">
              {!showWelcomeMessage ? (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white flex items-center justify-center gap-2"
                >
                  {GREETINGS[index]}
                  {/* Subtle red indicator dot */}
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse drop-shadow-[0_0_10px_rgba(239,68,68,0.8)] self-end mb-2" />
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="flex flex-col items-center gap-2"
                >
                  <motion.h1
                    initial={{ letterSpacing: "0.1em" }}
                    animate={{ letterSpacing: "normal" }}
                    transition={{ duration: 0.8 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-black text-white"
                  >
                    Welcome to <span className="text-red-500 drop-shadow-[0_0_15px_rgba(255,0,0,0.6)]">Sindhu.dev</span>
                  </motion.h1>
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "80px" }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className="h-1 bg-red-600 rounded-full"
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
