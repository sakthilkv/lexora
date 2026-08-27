"use client"

import { useState, useEffect, useRef } from "react"
import { io, Socket } from "socket.io-client"
import { URL } from "@/lib/utils"

import Board from "@/components/wordle/Board"
import Lobby from "@/components/wordle/Lobby"
import ScoreCard from "@/components/wordle/ScoreCard"
import { generateUUID } from "@/components/utils"
import JoinGame from "@/components/wordle/JoinGame"

function page() {
  const [status, setStatus] = useState(false)
  const [roomCode, setRoomCode] = useState("")
  const [roomState, setRoomState] = useState<null>(null)

  const [player, setPlayer] = useState<{
    name: string
    uid: string
  } | null>(null)

  const socketRef = useRef<Socket | null>(null)

  const [countdown, setCountDown] = useState<number | null>(null)

  //Get from ID - Useless
  useEffect(() => {
    const id = window.location.pathname.split("/").pop() || ""
    setRoomCode(id)
  }, [])

  //Socket setup
  useEffect(() => {
    const socket = io(URL)

    socketRef.current = socket

    socket.on("STATE", (state) => {
      setRoomState(state)
      console.log(state)
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [])

  useEffect(() => {
    const stored = localStorage.getItem("PlayerData")

    if (stored) {
      setPlayer(JSON.parse(stored))
    }
  }, [])
  useEffect(() => {
    if (!socketRef.current || !player || !roomCode) return

    socketRef.current.emit("ACTION", {
      type: "JOIN_ROOM",
      payload: {
        roomCode,
        name: player.name,
        uid: player.uid,
      },
    })

    const raw = localStorage.getItem("game_host")
    if (!raw) return

    const hostData = JSON.parse(raw)
    if (hostData.roomCode !== roomCode) return

    socketRef.current.emit("ACTION", {
      type: "CLAIM_ADMIN",
      payload: {
        roomCode: roomCode,
        hostKey: hostData.hostKey,
        playerId: player.uid,
      },
    })
  }, [player, roomCode])

  if (!player) {
    return (
      <JoinGame
        roomCode={roomCode}
        setPlayer={(name: string) => {
          const data = {
            name,
            uid: generateUUID(),
          }

          localStorage.setItem("PlayerData", JSON.stringify(data))
          setPlayer(data)
        }}
      />
    )
  }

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
