"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import type { ArtPiece, Player } from "@/app/page"

interface ResultsScreenProps {
  artPiece: ArtPiece
  players: Player[]
  onNext: () => void
  isLastRound: boolean
}

export function ResultsScreen({ artPiece, players, onNext, isLastRound }: ResultsScreenProps) {
  const [showPrice, setShowPrice] = useState(false)
  const [showGuesses, setShowGuesses] = useState(false)
  const [showWinner, setShowWinner] = useState(false)

  const sortedPlayers = [...players].sort(
    (a, b) => (a.difference || Number.POSITIVE_INFINITY) - (b.difference || Number.POSITIVE_INFINITY),
  )
  const winner = sortedPlayers[0]

  useEffect(() => {
    const t1 = setTimeout(() => setShowPrice(true), 800)
    const t2 = setTimeout(() => setShowGuesses(true), 2000)
    const t3 = setTimeout(() => setShowWinner(true), 3500)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
    }
  }, [])

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const formatDifference = (diff: number) => {
    const formatted = formatPrice(Math.abs(diff))
    return diff >= 0 ? `+${formatted}` : `-${formatted}`
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-background">
      {/* Artwork Preview */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
        <div className="w-28 h-28 mx-auto mb-4 bg-white p-2 shadow-[0_2px_20px_rgba(0,0,0,0.06)]">
          <img src={artPiece.image || "/placeholder.svg"} alt={artPiece.title} className="w-full h-full object-cover" />
        </div>
        <p className="font-bold uppercase tracking-wide">{artPiece.title}</p>
        <p className="text-sm text-muted-foreground">{artPiece.artist}</p>
      </motion.div>

      {/* Actual Price Reveal */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: showPrice ? 1 : 0 }} className="text-center mb-12">
        <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-3">Sold For</p>
        <motion.p
          initial={{ scale: 0.8 }}
          animate={{ scale: showPrice ? 1 : 0.8 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          {formatPrice(artPiece.actualPrice)}
        </motion.p>
      </motion.div>

      {/* Player Guesses */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: showGuesses ? 1 : 0 }}
        className="w-full max-w-lg space-y-2 mb-12"
      >
        {sortedPlayers.map((player, i) => {
          const isWinner = player.id === winner.id
          const guess = player.currentGuess || 0
          const diff = guess - artPiece.actualPrice

          return (
            <motion.div
              key={player.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{
                opacity: showGuesses ? 1 : 0,
                x: 0,
                scale: showWinner && isWinner ? 1.02 : 1,
              }}
              transition={{ delay: i * 0.15 }}
              className={`flex items-center gap-4 p-4 transition-all duration-300 ${
                showWinner && isWinner ? "bg-foreground text-background" : "bg-secondary/50"
              }`}
            >
              <div
                className={`w-10 h-10 flex items-center justify-center font-bold text-sm ${
                  showWinner && isWinner ? "bg-background text-foreground" : "bg-foreground text-background"
                }`}
              >
                {player.avatar}
              </div>

              <div className="flex-1">
                <p className="font-bold uppercase tracking-wide text-sm">{player.name}</p>
                <p className={`font-mono text-sm ${showWinner && isWinner ? "opacity-70" : "text-muted-foreground"}`}>
                  {formatPrice(guess)}
                </p>
              </div>

              <div className="text-right">
                <p
                  className={`font-mono text-lg font-bold ${
                    Math.abs(diff) === 0
                      ? "text-green-600"
                      : Math.abs(diff) < artPiece.actualPrice * 0.1
                        ? showWinner && isWinner
                          ? "opacity-90"
                          : "text-amber-600"
                        : ""
                  }`}
                >
                  {formatDifference(diff)}
                </p>
                {showWinner && isWinner && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-[10px] tracking-[0.3em] uppercase"
                  >
                    Winner
                  </motion.p>
                )}
              </div>
            </motion.div>
          )
        })}
      </motion.div>

      {/* Continue Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: showWinner ? 1 : 0 }}
        onClick={onNext}
        className="px-10 py-4 bg-foreground text-background text-sm uppercase tracking-[0.2em] font-semibold hover:opacity-80 transition-opacity"
      >
        {isLastRound ? "Final Results" : "Next Artwork"}
      </motion.button>
    </div>
  )
}
