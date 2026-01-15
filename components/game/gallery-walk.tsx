"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { ArtPiece } from "@/app/page"

interface GalleryWalkProps {
  artPiece: ArtPiece
  onComplete: () => void
}

export function GalleryWalk({ artPiece, onComplete }: GalleryWalkProps) {
  const [stage, setStage] = useState<"enter" | "viewing" | "details" | "ready">("enter")
  const [canProceed, setCanProceed] = useState(false)

  useEffect(() => {
    const timer1 = setTimeout(() => setStage("viewing"), 1500)
    const timer2 = setTimeout(() => setStage("details"), 4000)
    const timer3 = setTimeout(() => {
      setStage("ready")
      setCanProceed(true)
    }, 7000)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  const handleProceed = useCallback(() => {
    if (canProceed) {
      onComplete()
    }
  }, [canProceed, onComplete])

  return (
    <div className="min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      <AnimatePresence mode="wait">
        {stage === "enter" && (
          <motion.div
            key="enter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="text-center"
          >
            <p className="text-[10px] tracking-[0.5em] uppercase text-muted-foreground">Now Viewing</p>
          </motion.div>
        )}

        {(stage === "viewing" || stage === "details" || stage === "ready") && (
          <motion.div
            key="artwork"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative flex flex-col items-center px-8"
          >
            {/* Frame - clean white shadow */}
            <motion.div
              className="relative bg-white p-4 shadow-[0_2px_40px_rgba(0,0,0,0.08)]"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={artPiece.image || "/placeholder.svg"}
                alt={artPiece.title}
                className="max-h-[45vh] w-auto object-contain"
              />
            </motion.div>

            {/* Label - Gallery Style */}
            <AnimatePresence>
              {(stage === "details" || stage === "ready") && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="mt-8 text-center max-w-lg"
                >
                  <p className="text-2xl font-bold uppercase tracking-wide">{artPiece.artist}</p>
                  <p className="text-lg mt-2 text-muted-foreground">
                    <span className="italic">{artPiece.title}</span>, {artPiece.year}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">{artPiece.medium}</p>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.8 }}
                    className="mt-6 text-sm text-muted-foreground leading-relaxed"
                  >
                    "{artPiece.controversy}"
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Proceed Button */}
            <AnimatePresence>
              {stage === "ready" && (
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  onClick={handleProceed}
                  className="mt-12 px-10 py-4 bg-foreground text-background text-sm uppercase tracking-[0.2em] font-semibold hover:opacity-80 transition-opacity"
                >
                  Place Your Bid
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1 }}
      >
        <div className="flex gap-3">
          {["enter", "viewing", "details"].map((s, i) => (
            <div
              key={s}
              className={`w-8 h-0.5 transition-colors duration-500 ${
                ["enter", "viewing", "details", "ready"].indexOf(stage) >= i ? "bg-foreground" : "bg-border"
              }`}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
