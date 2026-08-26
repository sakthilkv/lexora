import express from "express"
import http from "http"
import { Server } from "socket.io"
import cors from "cors"
import crypto from "crypto"

enum STATUS {
  WAITING,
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
    status: "waiting",
    timer: {
      isActive: false,
      currentTime: 0,
    },
    p1: {
      score: 0,
    },
    p2: {
      score: 0,
    },
  }

  rooms.set(roomCode, state)
  roomLock.set(roomCode, hostKey)

  res.json({ roomCode, hostKey })
})

export { app, server, io }
