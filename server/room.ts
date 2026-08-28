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

const rooms = new Map()
const roomLock = new Map()
const countdowns = new Map<string, NodeJS.Timeout>()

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
            guesses: ["CRANE", "SLATE", "POINT"],
            eval: ["GNNYG", "NYNNN", "GNNNN"],
          },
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

      io.to(roomCode).emit("STATE", room)

      let countdown = 3

      io.to(roomCode).emit("COUNTDOWN", countdown)

      const interval = setInterval(() => {
        countdown--

        if (countdown <= 0) {
          clearInterval(interval)
          countdowns.delete(roomCode)

          room.status = STATUS.GAME

          io.to(roomCode).emit("COUNTDOWN", 0)
          io.to(roomCode).emit("STATE", room)

          return
        }

        io.to(roomCode).emit("COUNTDOWN", countdown)
      }, 1000)

      countdowns.set(roomCode, interval)
    }
  })
})
export { app, server, io }
