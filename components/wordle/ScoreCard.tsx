import React from "react"
import { formatTime } from "../utils"

type ScoreCardProps = {
  p1: string
  p2: string
  time: number
  p1Score: number
  p2Score: number
}
function Score({ name, score }: { name: string; score: number }) {
  return (
    <div className="text-center">
      <p className="text-xs font-medium text-muted-foreground uppercase">
        {name}
      </p>
      <p className="text-3xl font-bold tabular-nums">{score}</p>
    </div>
  )
}

function ScoreCard({ p1, p2, time, p1Score, p2Score }: ScoreCardProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="text-center">
        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
          Time
        </p>
        <p className="text-4xl font-bold tabular-nums">{formatTime(time)}</p>
      </div>

      <div className="mt-auto mb-8 rounded-xl border bg-card p-4 shadow-sm">
        <div className="flex items-center gap-8">
          <Score name={p1} score={p1Score} />
          <span className="text-sm font-bold text-muted-foreground">VS</span>
          <Score name={p2} score={p2Score} />
        </div>
      </div>
    </div>
  )
}

export default ScoreCard
