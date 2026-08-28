"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Check, Copy } from "lucide-react"
import { useRouter } from "next/navigation"
import { URL } from "@/lib/utils"
import { generateUUID } from "../utils"

const timers = [
  { label: "1 min", value: "60" },
  { label: "2 min", value: "120" },
  { label: "5 min", value: "300" },
  { label: "10 min", value: "600" },
]


function CreateGame() {
  const [name, setName] = useState("")
  const [settings, setSettings] = useState({})
  const [timer, setTimer] = useState("120")
  const [player, setPlayer] = useState({})

  const router = useRouter()

  const createGame = async () => {
    const res = await fetch(`${URL}/create-room`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        hostName: name,
        gameSettings: {
          timer: Number(timer),
        },
      }),
    })

    const data = await res.json()

    const playerData = {
      name,
      uid: generateUUID(),
    }

    localStorage.setItem(
      "game_host",
      JSON.stringify({
        roomCode: data.roomCode,
        hostKey: data.hostKey,
        name,
      })
    )

    localStorage.setItem("PlayerData", JSON.stringify(playerData))

    setPlayer(playerData)

    router.push(`/wordle/${data.roomCode}`)
  }
  return (
    <main className="flex h-full w-full items-center justify-center">
      <div className="w-full max-w-md border bg-card p-6 shadow-sm">
        <div className="space-y-6">
          <div className="text-center">
            <h1 className="text-2xl font-bold">Create Game</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Set up your game and invite an opponent.
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">Your name</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoFocus
            />
          </div>

          <div className="space-y-3">
            <Label>Game timer</Label>

            <RadioGroup
              value={timer}
              onValueChange={setTimer}
              className="grid grid-cols-4 gap-2"
            >
              {timers.map((option) => (
                <Label
                  key={option.value}
                  htmlFor={`timer-${option.value}`}
                  className="flex cursor-pointer flex-col items-center gap-2 border p-3"
                >
                  <RadioGroupItem
                    id={`timer-${option.value}`}
                    value={option.value}
                  />
                  <span className="text-sm font-medium">{option.label}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          <Button
            className="w-full"
            size="lg"
            disabled={!name.trim()}
            onClick={createGame}
          >
            Create Game
          </Button>
        </div>
      </div>
    </main>
  )
}

export default CreateGame
