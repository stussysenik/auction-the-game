"use client"

import { useState, useEffect, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"
import type { ArtPiece, Player } from "@/app/page"

interface AuctionRoundProps {
  artPiece: ArtPiece
  players: Player[]
  timeLimit: number
  onSubmit: (guesses: Record<string, number>) => void
  roundNumber: number
  totalRounds: number
}

export function AuctionRound({ artPiece, players, timeLimit, onSubmit, roundNumber, totalRounds }: AuctionRoundProps) {
  const [showHammer, setShowHammer] = useState(true)
  const [timeLeft, setTimeLeft] = useState(timeLimit)
  const [guesses, setGuesses] = useState<Record<string, string>>({})
  const [submitted, setSubmitted] = useState<Record<string, boolean>>({})
  const [isTimerRunning, setIsTimerRunning] = useState(false)
  const [showArtwork, setShowArtwork] = useState(false)
  const [activePlayerId, setActivePlayerId] = useState<string | null>(null)

  useEffect(() => {
    const hammerTimer = setTimeout(() => {
      setShowHammer(false)
      setIsTimerRunning(true)
    }, 2000)

    return () => clearTimeout(hammerTimer)
  }, [])

  const handleTimeUp = useCallback(() => {
    const finalGuesses: Record<string, number> = {}
    players.forEach((p) => {
      finalGuesses[p.id] = Number.parseFloat(guesses[p.id] || "0") || 0
    })
    onSubmit(finalGuesses)
  }, [guesses, onSubmit, players])

  useEffect(() => {
    if (!isTimerRunning) return
    if (timeLeft <= 0) {
      handleTimeUp()
      return
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeLeft, isTimerRunning, handleTimeUp])

  const handleGuessChange = (playerId: string, value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, "")
    const parts = cleaned.split(".")
    const formatted = parts.length > 2 ? parts[0] + "." + parts.slice(1).join("") : cleaned
    setGuesses((prev) => ({ ...prev, [playerId]: formatted }))
  }

  const handlePlayerSubmit = (playerId: string) => {
    setSubmitted((prev) => ({ ...prev, [playerId]: true }))
    setActivePlayerId(null)

    const newSubmitted = { ...submitted, [playerId]: true }
    if (players.every((p) => newSubmitted[p.id])) {
      const finalGuesses: Record<string, number> = {}
      players.forEach((p) => {
        finalGuesses[p.id] = Number.parseFloat(guesses[p.id] || "0") || 0
      })
      onSubmit(finalGuesses)
    }
  }

  const formatPrice = (value: string) => {
    const num = Number.parseFloat(value)
    if (isNaN(num)) return "$0.00"
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hammer Animation */}
      <AnimatePresence>
        {showHammer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background flex items-center justify-center"
          >
            <motion.div
              initial={{ rotate: -45, y: -30 }}
              animate={{
                rotate: [null, 20, -45, 20, 0],
                y: [null, 10, -20, 10, 0],
              }}
              transition={{
                duration: 1.5,
                times: [0, 0.25, 0.5, 0.75, 1],
                ease: "easeOut",
              }}
              className="text-center"
            >
              <div className="text-8xl mb-6">&#128296;</div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-xl uppercase tracking-[0.3em] font-bold"
              >
                Place Your Bids
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <header className="p-6 flex justify-between items-center border-b border-border">
        <div>
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
            Round {roundNumber}/{totalRounds}
          </p>
        </div>

        {/* Timer */}
        <motion.div
          animate={{
            scale: timeLeft <= 5 ? [1, 1.05, 1] : 1,
            color: timeLeft <= 5 ? "#dc2626" : "inherit",
          }}
          transition={{ repeat: timeLeft <= 5 ? Number.POSITIVE_INFINITY : 0, duration: 0.5 }}
          className="font-mono text-4xl font-bold tabular-nums"
        >
          {timeLeft}
        </motion.div>

        {/* View Artwork Toggle */}
        <button
          onClick={() => setShowArtwork(!showArtwork)}
          className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground hover:text-foreground transition-colors"
        >
          {showArtwork ? "Hide Art" : "View Art"}
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Artwork Side - Toggleable */}
        <AnimatePresence>
          {showArtwork && (
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "50%" }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ duration: 0.3 }}
              className="p-8 flex flex-col items-center justify-center bg-secondary/30 border-r border-border overflow-hidden"
            >
              <div className="bg-white p-3 shadow-[0_2px_30px_rgba(0,0,0,0.06)]">
                <img
                  src={artPiece.image || "/placeholder.svg"}
                  alt={artPiece.title}
                  className="max-h-[35vh] w-auto object-contain"
                />
              </div>
              <div className="mt-6 text-center">
                <p className="font-bold uppercase tracking-wide">{artPiece.artist}</p>
                <p className="text-muted-foreground mt-1">
                  <span className="italic">{artPiece.title}</span>, {artPiece.year}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bidding Side */}
        <div className={`flex-1 p-8 flex flex-col ${showArtwork ? "" : "items-center justify-center"}`}>
          {/* Mini artwork reference when art panel is hidden */}
          {!showArtwork && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-8 flex items-center gap-4">
              <div className="w-16 h-16 bg-white p-1 shadow-sm">
                <img
                  src={artPiece.image || "/placeholder.svg"}
                  alt={artPiece.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-bold uppercase text-sm tracking-wide">{artPiece.artist}</p>
                <p className="text-sm text-muted-foreground italic">{artPiece.title}</p>
              </div>
            </motion.div>
          )}

          <h2 className="text-2xl font-bold uppercase tracking-[0.2em] mb-8 text-center">Your Valuation</h2>

          <div className="flex flex-col gap-3 max-w-md mx-auto w-full">
            {players.map((player, i) => {
              const isActive = activePlayerId === player.id
              const isSubmitted = submitted[player.id]

              return (
                <motion.div
                  key={player.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + (showHammer ? 2 : 0) }}
                  className={`relative transition-all duration-200 ${isActive ? "ring-2 ring-foreground" : ""}`}
                >
                  <div className="flex items-center gap-3 bg-secondary/50 p-2">
                    <div className="w-10 h-10 bg-foreground text-background flex items-center justify-center font-bold text-sm shrink-0">
                      {player.avatar}
                    </div>

                    <div className="flex-1 relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono text-lg">
                        $
                      </span>
                      <input
                        type="text"
                        inputMode="decimal"
                        value={guesses[player.id] || ""}
                        onChange={(e) => handleGuessChange(player.id, e.target.value)}
                        onFocus={() => setActivePlayerId(player.id)}
                        onBlur={() => setActivePlayerId(null)}
                        disabled={isSubmitted}
                        placeholder="0.00"
                        className="w-full pl-8 pr-3 py-3 bg-background font-mono text-xl text-right disabled:opacity-40 focus:outline-none"
                      />
                    </div>

                    <button
                      onClick={() => handlePlayerSubmit(player.id)}
                      disabled={isSubmitted || !guesses[player.id]}
                      className="px-4 py-3 bg-foreground text-background text-xs uppercase tracking-[0.15em] font-bold disabled:opacity-30 hover:opacity-80 transition-opacity min-w-[70px]"
                    >
                      {isSubmitted ? "Locked" : "Lock"}
                    </button>
                  </div>

                  {guesses[player.id] && !isSubmitted && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs text-muted-foreground text-right mt-1 font-mono px-2"
                    >
                      {formatPrice(guesses[player.id])}
                    </motion.p>
                  )}
                </motion.div>
              )
            })}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            transition={{ delay: showHammer ? 3.5 : 1 }}
            className="text-center text-[10px] tracking-[0.3em] uppercase text-muted-foreground mt-8"
          >
            Precision to cents wins
          </motion.p>
        </div>
      </div>
    </div>
  )
}
