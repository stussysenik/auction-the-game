"use client"

import { motion } from "framer-motion"
import type { GameConfig, GamePhase } from "@/app/page"

interface HostConsoleProps {
  config: GameConfig
  onConfigChange: (config: GameConfig) => void
  currentPhase: GamePhase
  onClose: () => void
}

export function HostConsole({ config, onConfigChange, currentPhase, onClose }: HostConsoleProps) {
  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="fixed right-0 top-0 h-full w-80 bg-background border-l border-border p-6 z-50 overflow-y-auto"
    >
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-serif text-xl">Host Console</h2>
        <button onClick={onClose} className="text-2xl hover:opacity-60">
          ×
        </button>
      </div>

      {/* Current Phase */}
      <div className="mb-8">
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-2">Current Phase</p>
        <p className="font-mono text-lg capitalize">{currentPhase}</p>
      </div>

      {/* Configuration */}
      <div className="space-y-6">
        <div>
          <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">
            Round Time (seconds)
          </label>
          <input
            type="range"
            min="10"
            max="60"
            value={config.roundTime}
            onChange={(e) => onConfigChange({ ...config, roundTime: Number.parseInt(e.target.value) })}
            className="w-full"
          />
          <p className="font-mono text-center mt-1">{config.roundTime}s</p>
        </div>

        <div>
          <label className="text-xs tracking-widest uppercase text-muted-foreground block mb-2">Total Rounds</label>
          <input
            type="range"
            min="1"
            max="6"
            value={config.totalRounds}
            onChange={(e) => onConfigChange({ ...config, totalRounds: Number.parseInt(e.target.value) })}
            className="w-full"
          />
          <p className="font-mono text-center mt-1">{config.totalRounds}</p>
        </div>

        <div className="flex items-center justify-between">
          <label className="text-xs tracking-widest uppercase text-muted-foreground">Show Price Hints</label>
          <button
            onClick={() => onConfigChange({ ...config, showHints: !config.showHints })}
            className={`w-12 h-6 rounded-full transition-colors ${config.showHints ? "bg-foreground" : "bg-border"}`}
          >
            <div
              className={`w-5 h-5 bg-background rounded-full transition-transform ${
                config.showHints ? "translate-x-6" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Instructions */}
      <div className="mt-12 pt-6 border-t border-border">
        <p className="text-xs tracking-widest uppercase text-muted-foreground mb-4">Game Flow</p>
        <ol className="text-sm space-y-2 text-muted-foreground">
          <li className={currentPhase === "lobby" ? "text-foreground" : ""}>1. Lobby → Players join</li>
          <li className={currentPhase === "gallery" ? "text-foreground" : ""}>2. Gallery → View artwork</li>
          <li className={currentPhase === "auction" ? "text-foreground" : ""}>3. Auction → Place bids</li>
          <li className={currentPhase === "results" ? "text-foreground" : ""}>4. Results → See who won</li>
          <li className={currentPhase === "final" ? "text-foreground" : ""}>5. Final → Champion crowned</li>
        </ol>
      </div>
    </motion.div>
  )
}
