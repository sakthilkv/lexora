enum STATUS {
  WAITING,
  READY,
  COUNTDOWN,
  GAME,
  GAMEOVER,
}

type GameSettingsProps = {
  timer: number
}

type BoardProps = {
  guesses: string[]
  eval: string[]
}

type PlayerProps = {
  uid: string
  name: string
  score?: number
  board: BoardProps
  isHost: boolean
  status: string
}

type RoomStateProps = {
  roomCode: string
  host: string
  settings: GameSettingsProps
  status: STATUS

  adminPlayerId: string | null

  timer: {
    isActive: boolean
    currentTime: number
  }
  
  players: Record<string, PlayerProps>
}
