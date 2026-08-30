import express from "express"
import http from "http"
import { Server } from "socket.io"
import cors from "cors"
import crypto from "crypto"

enum STATUS {
  WAITING,
  READY,
  COUNTDOWN,
  GAME,
  GAMEOVER,
}

// Http setup
const app = express()
app.use(cors())
app.use(express.json())

// socket setup
const server = http.createServer(app)

const io = new Server(server, {
  cors: { origin: "http://localhost:3000" },
})

function genID() {
  return Math.random().toString(36).slice(2, 8)
}

import fs from "fs"
import path from "path"

const words = fs
  .readFileSync(path.join(process.cwd(), "data/valid-words.txt"), "utf-8")
  .split(/\r?\n/)
  .map((word) => word.trim())
  .filter((word) => word.length === 5)

function getRandomAnswer(): string {
  if (words.length === 0) {
    throw new Error("No valid words found")
  }

  const word = words[Math.floor(Math.random() * words.length)] || "CRANE"
  console.log(word)
  return word.toUpperCase()
}

function evaluateGuess(word: string, answer: string): string {
  const result = Array(5).fill("N")
  const remaining = answer.split("")

  for (let i = 0; i < 5; i++) {
    if (word[i] === answer[i]) {
      result[i] = "G"
      remaining[i] = ""
    }
  }

  for (let i = 0; i < 5; i++) {
    if (result[i] === "G") continue

    const index = remaining.indexOf(word.charAt(i))

    if (index !== -1) {
      result[i] = "Y"
      remaining[index] = ""
    }
  }

  return result.join("")
}
const rooms = new Map()
const roomLock = new Map()
const countdowns = new Map<string, NodeJS.Timeout>()
const answers = new Map<string, Map<string, string>>()
const gameTimers = new Map<string, NodeJS.Timeout>()

app.post("/create-room", (req: any, res: any) => {
  const { hostName, gameSettings } = req.body

  if (!hostName || !gameSettings) {
    return res.status(400).json({ error: "Invalid payload" })
  }

  const roomCode = genID().toUpperCase()
  const hostKey = crypto.randomBytes(8).toString("hex")

  const state = {
    roomCode,
    host: hostName,
    settings: gameSettings,
    status: STATUS.WAITING,
    timer: {
      isActive: false,
      currentTime: 0,
    },
    players: {},
  }

  rooms.set(roomCode, state)
  roomLock.set(roomCode, hostKey)

  res.json({ roomCode, hostKey })
})

io.on("connection", (socket) => {
  socket.on("ACTION", ({ type, payload }) => {
    if (!type || !payload) return

    if (type === "JOIN_ROOM") {
      const { roomCode, ...playerData } = payload
      const room = rooms.get(roomCode)
      if (!room) return

      socket.join(roomCode)
      socket.data.roomCode = roomCode
      socket.data.player = playerData

      if (!room.players[playerData.uid]) {
        room.players[playerData.uid] = {
          ...playerData,
          board: {
            guesses: [],
            eval: [],
          },
          score: 0,
          isHost: false,
          status: "joined",
        }
      }

      if (
        Object.keys(room.players).length === 2 &&
        room.status === STATUS.WAITING
      ) {
        room.status = STATUS.READY
      }

      socket.emit("STATE", room)
      socket.to(roomCode).emit("STATE", room)
    }

    if (type === "CLAIM_ADMIN") {
      const { roomCode, hostKey, playerId } = payload

      const room = rooms.get(roomCode)
      if (!room) return

      if (roomLock.get(roomCode) !== hostKey) return

      const player = room.players[playerId]
      if (!player) return

      room.adminPlayerId = playerId
      player.isHost = true
      console.log(room)
      io.to(roomCode).emit("STATE", room)
    }

    if (type === "START_GAME") {
      const { roomCode, hostKey } = payload

      if (roomLock.get(roomCode) !== hostKey) return

      const room = rooms.get(roomCode)
      if (!room) return

      if (countdowns.has(roomCode)) return

      room.status = STATUS.COUNTDOWN

      const playerAnswers = new Map<string, string>()

      for (const uid of Object.keys(room.players)) {
        playerAnswers.set(uid, getRandomAnswer())
      }

      answers.set(roomCode, playerAnswers)

      io.to(roomCode).emit("STATE", room)

      let countdown = 3
      io.to(roomCode).emit("COUNTDOWN", countdown)

      const interval = setInterval(() => {
        countdown--

        if (countdown <= 0) {
          clearInterval(interval)
          countdowns.delete(roomCode)

          room.status = STATUS.GAME
          room.timer.isActive = true
          room.timer.currentTime = room.settings.timer

          io.to(roomCode).emit("COUNTDOWN", 0)
          io.to(roomCode).emit("STATE", room)

          let remainingTime = room.settings.timer

          const timer = setInterval(() => {
            remainingTime--

            room.timer.currentTime = remainingTime

            if (remainingTime <= 0) {
              clearInterval(timer)
              gameTimers.delete(roomCode)

              room.timer.currentTime = 0
              room.timer.isActive = false
              room.status = STATUS.GAMEOVER

              io.to(roomCode).emit("STATE", room)

              return
            }

            io.to(roomCode).emit("STATE", room)
          }, 1000)

          gameTimers.set(roomCode, timer)

          return
        }

        io.to(roomCode).emit("COUNTDOWN", countdown)
      }, 1000)

      countdowns.set(roomCode, interval)
    }
    if (type === "GUESS") {
      const { roomCode, uid, guess } = payload

      const room = rooms.get(roomCode)
      if (!room || room.status !== STATUS.GAME) return

      const player = room.players[uid]
      if (!player) return

      const playerAnswers = answers.get(roomCode)
      if (!playerAnswers) return

      const answer = playerAnswers.get(uid)
      if (!answer) return

      const normalizedGuess = guess.toUpperCase()

      if (normalizedGuess.length !== answer.length) return

      const evaluation = evaluateGuess(normalizedGuess, answer)

      player.board.guesses.push(normalizedGuess)
      player.board.eval.push(evaluation)

      io.to(roomCode).emit("STATE", room)

      if (normalizedGuess === answer) {
        player.score++

        playerAnswers.set(uid, getRandomAnswer())

        player.board.guesses = []
        player.board.eval = []

        io.to(roomCode).emit("STATE", room)
      }
    }
  })
})
export { app, server, io }
