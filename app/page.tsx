"use client"

import { useState } from "react"
import { LobbyScreen } from "@/components/game/lobby-screen"
import { GalleryWalk } from "@/components/game/gallery-walk"
import { AuctionRound } from "@/components/game/auction-round"
import { ResultsScreen } from "@/components/game/results-screen"
import { FinalStandings } from "@/components/game/final-standings"
import { HostConsole } from "@/components/game/host-console"

export type Player = {
  id: string
  name: string
  avatar: string
  score: number
  currentGuess?: number
  difference?: number
}

export type ArtPiece = {
  id: string
  title: string
  artist: string
  year: string
  medium: string
  actualPrice: number
  image: string
  controversy: string
}

export type GameConfig = {
  roundTime: number
  totalRounds: number
  showHints: boolean
}

const SAMPLE_ART: ArtPiece[] = [
  {
    id: "1",
    title: "Comedian",
    artist: "Maurizio Cattelan",
    year: "2019",
    medium: "Banana, duct tape",
    actualPrice: 6200000,
    image: "/images/image.png",
    controversy: "A banana. Duct-taped to a wall. Sold at Art Basel Miami.",
  },
  {
    id: "2",
    title: "COMPANION (Passing Through)",
    artist: "KAWS",
    year: "2010",
    medium: "Painted bronze",
    actualPrice: 14800000,
    image: "/kaws-grey-companion-sculpture-lying-down.jpg",
    controversy: "A cartoon character lying face down. Depression or art?",
  },
  {
    id: "3",
    title: "Untitled",
    artist: "Jean-Michel Basquiat",
    year: "1982",
    medium: "Acrylic and spray paint on canvas",
    actualPrice: 110500000,
    image: "/basquiat-skull-painting-colorful-neo-expressionist.jpg",
    controversy: "Graffiti on canvas. Now worth more than most buildings.",
  },
  {
    id: "4",
    title: "Balloon Dog (Orange)",
    artist: "Jeff Koons",
    year: "1994-2000",
    medium: "Mirror-polished stainless steel",
    actualPrice: 58400000,
    image: "/jeff-koons-orange-balloon-dog-sculpture-reflective.jpg",
    controversy: "A children's party decoration. Made of steel. The size of a house.",
  },
  {
    id: "5",
    title: "Onement VI",
    artist: "Barnett Newman",
    year: "1953",
    medium: "Oil on canvas",
    actualPrice: 43800000,
    image: "/barnett-newman-blue-painting-with-single-stripe-mi.jpg",
    controversy: "A blue canvas with a single stripe. That's it.",
  },
  {
    id: "6",
    title: "My Bed",
    artist: "Tracey Emin",
    year: "1998",
    medium: "Mattress, linens, objects",
    actualPrice: 4400000,
    image: "/unmade-bed-messy-sheets-art-installation.jpg",
    controversy: "An unmade bed with personal items. Nominated for the Turner Prize.",
  },
]

const SAMPLE_PLAYERS: Player[] = [
  { id: "1", name: "Sarah", avatar: "S", score: 0 },
  { id: "2", name: "Marcus", avatar: "M", score: 0 },
  { id: "3", name: "Elena", avatar: "E", score: 0 },
  { id: "4", name: "James", avatar: "J", score: 0 },
]

export type GamePhase = "lobby" | "gallery" | "auction" | "results" | "final"

export default function ArtAuctionGame() {
  const [phase, setPhase] = useState<GamePhase>("lobby")
  const [players, setPlayers] = useState<Player[]>(SAMPLE_PLAYERS)
  const [currentRound, setCurrentRound] = useState(0)
  const [config, setConfig] = useState<GameConfig>({
    roundTime: 30,
    totalRounds: 3,
    showHints: false,
  })
  const [showHostConsole, setShowHostConsole] = useState(false)
  const [isHost, setIsHost] = useState(false)

  const currentArt = SAMPLE_ART[currentRound % SAMPLE_ART.length]

  const handleStartGame = (asHost: boolean) => {
    setIsHost(asHost)
    setShowHostConsole(asHost)
    setPhase("gallery")
  }

  const handleGalleryComplete = () => {
    setPhase("auction")
  }

  const handleSubmitGuesses = (guesses: Record<string, number>) => {
    const updatedPlayers = players.map((player) => {
      const guess = guesses[player.id] || 0
      const difference = Math.abs(guess - currentArt.actualPrice)
      return { ...player, currentGuess: guess, difference }
    })

    // Sort by closest guess and award points
    const sorted = [...updatedPlayers].sort(
      (a, b) => (a.difference || Number.POSITIVE_INFINITY) - (b.difference || Number.POSITIVE_INFINITY),
    )
    const winner = sorted[0]

    const finalPlayers = updatedPlayers.map((p) => ({
      ...p,
      score: p.id === winner.id ? p.score + 1000 : p.score,
    }))

    setPlayers(finalPlayers)
    setPhase("results")
  }

  const handleNextRound = () => {
    if (currentRound + 1 >= config.totalRounds) {
      setPhase("final")
    } else {
      setCurrentRound((prev) => prev + 1)
      setPlayers(players.map((p) => ({ ...p, currentGuess: undefined, difference: undefined })))
      setPhase("gallery")
    }
  }

  const handleRestart = () => {
    setPhase("lobby")
    setCurrentRound(0)
    setPlayers(SAMPLE_PLAYERS)
  }

  return (
    <div className="min-h-screen bg-background">
      {phase === "lobby" && (
        <LobbyScreen players={players} onStart={handleStartGame} config={config} onConfigChange={setConfig} />
      )}

      {phase === "gallery" && <GalleryWalk artPiece={currentArt} onComplete={handleGalleryComplete} />}

      {phase === "auction" && (
        <AuctionRound
          artPiece={currentArt}
          players={players}
          timeLimit={config.roundTime}
          onSubmit={handleSubmitGuesses}
          roundNumber={currentRound + 1}
          totalRounds={config.totalRounds}
        />
      )}

      {phase === "results" && (
        <ResultsScreen
          artPiece={currentArt}
          players={players}
          onNext={handleNextRound}
          isLastRound={currentRound + 1 >= config.totalRounds}
        />
      )}

      {phase === "final" && <FinalStandings players={players} onRestart={handleRestart} />}

      {showHostConsole && (
        <HostConsole
          config={config}
          onConfigChange={setConfig}
          currentPhase={phase}
          onClose={() => setShowHostConsole(false)}
        />
      )}
    </div>
  )
}
