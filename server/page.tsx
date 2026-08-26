"use client"

import { useState } from "react"
import Board from "@/components/wordle/Board"
import CreateGame from "@/components/wordle/CreateGame"
import ScoreCard from "@/components/wordle/ScoreCard"

function Page() {
  return (
    <main className="flex h-full w-full items-start justify-center gap-16 px-8 pt-8">
      <CreateGame />
    </main>
  )
}

export default Page
