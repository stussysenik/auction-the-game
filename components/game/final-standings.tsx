"use client"

import { motion } from "framer-motion"
import type { Player } from "@/app/page"

interface FinalStandingsProps {
  players: Player[]
  onRestart: () => void
}

export function FinalStandings({ players, onRestart }: FinalStandingsProps) {
  const sortedPlayers = [...players].sort((a, b) => b.score - a.score)
  const winner = sortedPlayers[0]

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 bg-background">
      {/* Winner Announcement */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center mb-12"
      >
        <p className="text-[10px] tracking-[0.5em] uppercase text-muted-foreground mb-6">The Connoisseur</p>
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
          className="text-6xl md:text-8xl font-bold uppercase tracking-tight"
        >
          {winner.name}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 font-mono text-3xl font-bold"
        >
          {winner.score.toLocaleString()} pts
        </motion.p>
      </motion.div>

      {/* All Players */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="w-full max-w-sm space-y-2 mb-12"
      >
        {sortedPlayers.map((player, i) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3 + i * 0.1 }}
            className={`flex items-center gap-4 p-3 ${i === 0 ? "bg-foreground text-background" : "bg-secondary/50"}`}
          >
            <span className="font-mono text-sm w-6 font-bold">{i + 1}.</span>
            <div
              className={`w-8 h-8 flex items-center justify-center font-bold text-sm ${
                i === 0 ? "bg-background text-foreground" : "bg-foreground text-background"
              }`}
            >
              {player.avatar}
            </div>
            <span className="flex-1 font-bold uppercase tracking-wide text-sm">{player.name}</span>
            <span className="font-mono font-bold">{player.score.toLocaleString()}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Restart */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={onRestart}
        className="px-10 py-4 border-2 border-foreground text-sm uppercase tracking-[0.2em] font-semibold hover:bg-foreground hover:text-background transition-colors"
      >
        New Exhibition
      </motion.button>
    </div>
  )
}
