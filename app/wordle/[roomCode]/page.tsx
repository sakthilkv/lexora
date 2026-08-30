"use client"

import { useState, useEffect, useRef } from "react"
import { io, Socket } from "socket.io-client"
import { URL } from "@/lib/utils"

import Board from "@/components/wordle/Board"
import Lobby from "@/components/wordle/Lobby"
import ScoreCard from "@/components/wordle/ScoreCard"
import { generateUUID, STATUS } from "@/components/utils"
import JoinGame from "@/components/wordle/JoinGame"
import { Button } from "@/components/ui/button"
import AutoBoard from "@/components/wordle/AutoBoard"

function page() {
  const [roomCode, setRoomCode] = useState("")
  const [roomState, setRoomState] = useState<RoomStateProps>()

  const [player, setPlayer] = useState<{
    name: string
    uid: string
  } | null>(null)
  const isAdmin = !!player && roomState?.adminPlayerId === player.uid

  const socketRef = useRef<Socket | null>(null)

  const [countdown, setCountDown] = useState<number | null>(null)

  //Get ID from URL
  useEffect(() => {
    const id = window.location.pathname.split("/").pop() || ""
    setRoomCode(id)
  }, [])

  //Socket setup and RoomState
  useEffect(() => {
    const socket = io(URL)

    socketRef.current = socket

    socket.on("STATE", (state) => {
      setRoomState(state)
      console.log(state)
    })

    socket.on("COUNTDOWN", (value: number) => {
      setCountDown(value)
    })

    return () => {
      socket.disconnect()
      socketRef.current = null
    }
  }, [])

  //get player data
  useEffect(() => {
    const stored = localStorage.getItem("PlayerData")

    if (stored) {
      setPlayer(JSON.parse(stored))
    }
  }, [])

  // Join the room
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

    // save host details
    const raw = localStorage.getItem("game_host")
    if (!raw) return

    const hostData = JSON.parse(raw)
    if (hostData.roomCode !== roomCode) return

    //try to claim admin
    socketRef.current.emit("ACTION", {
      type: "CLAIM_ADMIN",
      payload: {
        roomCode: roomCode,
        hostKey: hostData.hostKey,
        playerId: player.uid,
      },
    })
  }, [player, roomCode])

  //create new player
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

  const opponent = roomState
    ? Object.values(roomState.players).find((p) => p.uid !== player.uid)
    : undefined

  return (
    <main className="flex h-full w-full items-start justify-center gap-16 px-8 pt-8">
      <div className="flex h-full w-full items-center justify-center">
        {roomState?.status === STATUS.GAME ? (
          <>
            <Board
              guesses={roomState?.players[player.uid]?.board.guesses ?? []}
              evaluations={roomState?.players[player.uid]?.board.eval ?? []}
              onGuess={(guess: string) => {
                socketRef.current?.emit("ACTION", {
                  type: "GUESS",
                  payload: {
                    roomCode,
                    uid: player.uid,
                    guess,
                  },
                })
              }}
            />

            <div className="flex h-full min-w-40 flex-col items-center gap-4">
              <ScoreCard
                p1={player.name}
                p2={opponent?.name ?? "Waiting"}
                time={roomState.timer.currentTime}
                p1Score={roomState.players[player.uid]?.score ?? 0}
                p2Score={opponent?.score ?? 0}
              />
            </div>

            <AutoBoard
              guesses={opponent?.board.guesses ?? []}
              eval={opponent?.board.eval ?? []}
            />
          </>
        ) : (
          <div className="w-full max-w-md">
            <div className="w-full max-w-md border bg-card p-6 shadow-sm">
              <Lobby
                roomCode={roomCode}
                opponentStatus={roomState?.status === STATUS.READY}
                countdown={countdown}
              />
            </div>
            {isAdmin && roomState?.status === STATUS.READY && (
              <Button
                className="mt-6 w-full"
                size="lg"
                onClick={() => {
                  const raw = localStorage.getItem("game_host")
                  if (!raw) return

                  const hostData = JSON.parse(raw)

                  socketRef.current?.emit("ACTION", {
                    type: "START_GAME",
                    payload: {
                      roomCode,
                      hostKey: hostData.hostKey,
                    },
                  })
                }}
              >
                Start Game
              </Button>
            )}
          </div>
        )}
      </div>
    </main>
  )
}

export default page
