"use client"

import Board from "@/components/wordle/Board"
import Lobby from "@/components/wordle/Lobby"
import ScoreCard from "@/components/wordle/ScoreCard"
import React, { useEffect, useState } from "react"

function page() {
  const [status, setStatus] = useState(false)
  const [roomCode, setRoomCode] = useState("")
  const [countdown, setCountDown] = useState<number | null>(null)

  useEffect(() => {
    let count = 5
    setCountDown(count)

    const interval = setInterval(() => {
      count -= 1

      if (count <= 0) {
        clearInterval(interval)
        setCountDown(null)
        return
      }

      setCountDown(count)
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const id = window.location.pathname.split("/").pop() || ""
    setRoomCode(id)
  }, [])

  return (
    <main className="flex h-full w-full items-start justify-center gap-16 px-8 pt-8">
      <div className="flex h-full w-full items-center justify-center">
        {status ? (
          <>
            <Board />

            <div className="flex h-full min-w-40 flex-col items-center">
              <ScoreCard
                p1="Sakthi"
                p2="Pravin"
                time={56}
                p1Score={99}
                p2Score={67}
              />
            </div>

            <Board disabled />
          </>
        ) : (
          <div className="w-full max-w-md border bg-card p-6 shadow-sm">
            <Lobby roomCode={roomCode} countdown={countdown} />
          </div>
        )}
      </div>
    </main>
  )
}

export default page
