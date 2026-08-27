"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type JoinGameProps = {
  roomCode: string
  setPlayer: (name: string) => void
}

function JoinGame({ roomCode, setPlayer }: JoinGameProps) {
  const [name, setName] = useState("")

  const joinGame = () => {
    if (!name.trim()) return

    setPlayer(name.trim())
  }

  return (
    <Dialog open>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Join Game</DialogTitle>
          <DialogDescription>
            Enter your name to join the game.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <div className="space-y-2">
            <Label>Room code</Label>

            <div className="border bg-muted px-4 py-3 text-center text-2xl font-bold tracking-[0.3em]">
              {roomCode || "------"}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Your name</Label>

            <Input
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  joinGame()
                }
              }}
            />
          </div>

          <Button
            className="w-full"
            size="lg"
            disabled={!name.trim()}
            onClick={joinGame}
          >
            Join Game
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default JoinGame
