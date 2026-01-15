"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import type { Player, GameConfig } from "@/app/page"

interface LobbyScreenProps {
  players: Player[]
  onStart: (asHost: boolean) => void
  config: GameConfig
  onConfigChange: (config: GameConfig) => void
}

export function LobbyScreen({ players, onStart, config, onConfigChange }: LobbyScreenProps) {
  const [joinCode] = useState("MOMA-2024")

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-background">
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="mb-16 text-center"
      >
        <h1 className="text-7xl md:text-9xl font-bold tracking-tight uppercase leading-none">
          THE
          <br />
          AUCTION
        </h1>
        <p className="mt-6 text-muted-foreground tracking-[0.3em] uppercase text-xs font-medium">
          Contemporary Art Price Game
        </p>
      </motion.div>

      {/* Join Code */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mb-12 text-center"
      >
        <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mb-2">Room Code</p>
        <p className="font-mono text-2xl tracking-[0.3em] font-medium">{joinCode}</p>
      </motion.div>

      {/* Players */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="flex gap-8 mb-16"
      >
        {players.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 + i * 0.15, duration: 0.6 }}
            className="flex flex-col items-center gap-3"
          >
            <div className="w-12 h-12 bg-foreground text-background flex items-center justify-center text-lg font-bold">
              {player.avatar}
            </div>
            <span className="text-xs uppercase tracking-widest">{player.name}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Config Preview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="mb-12 flex gap-16 text-center"
      >
        <div>
          <p className="text-4xl font-bold">{config.totalRounds}</p>
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mt-1">Rounds</p>
        </div>
        <div>
          <p className="text-4xl font-bold">{config.roundTime}s</p>
          <p className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground mt-1">Per Round</p>
        </div>
      </motion.div>

      {/* Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="flex gap-4"
      >
        <button
          onClick={() => onStart(false)}
          className="px-10 py-4 bg-foreground text-background text-sm uppercase tracking-[0.2em] font-semibold hover:opacity-80 transition-opacity"
        >
          Enter Gallery
        </button>
        <button
          onClick={() => onStart(true)}
          className="px-8 py-4 border-2 border-foreground text-sm uppercase tracking-[0.2em] font-semibold hover:bg-foreground hover:text-background transition-colors"
        >
          Host
        </button>
      </motion.div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 text-[10px] tracking-[0.4em] uppercase text-muted-foreground"
      >
        Guess the price. To the cent.
      </motion.p>
    </div>
  )
}
