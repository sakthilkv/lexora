"use client"

import React, { useState } from "react"
import { Button } from "../ui/button"
import { Check, Copy } from "lucide-react"

type LobbyProps = {
  roomCode: string
  countdown: number | null
}

function Lobby({ roomCode, countdown }: LobbyProps) {
  const [copied, setCopied] = useState(false)

  async function copyCode() {
    await navigator.clipboard.writeText(roomCode)
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 1500)
  }

  return (
    <div>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-bold">
            {countdown !== null ? "Get Ready!" : "Game Created"}
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            {countdown !== null
              ? "The match is about to begin."
              : "Share the code with your opponent."}
          </p>
        </div>

        {countdown !== null ? (
          <div className="text-center">
            <p className="text-sm font-medium text-muted-foreground">
              Match starts in...
            </p>

            <p className="mt-2 font-mono text-7xl font-bold tabular-nums">
              {countdown}
            </p>
          </div>
        ) : (
          <>
            <div className="border bg-muted/50 p-6 text-center">
              <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                Game Code
              </p>

              <p className="mt-2 font-mono text-4xl font-bold tracking-[0.3em]">
                {roomCode}
              </p>
            </div>

            <Button variant="outline" className="w-full" onClick={copyCode}>
              {copied ? (
                <>
                  <Check />
                  Copied
                </>
              ) : (
                <>
                  <Copy />
                  Copy Code
                </>
              )}
            </Button>

            <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
              <span className="size-2 animate-pulse bg-primary" />
              Waiting for an opponent to join...
            </div>
          </>
        )}
      </div>
    </div>
  )
}

export default Lobby
