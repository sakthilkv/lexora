"use client"

import { useState } from "react"
import CreateGame from "@/components/wordle/CreateGame"

function Page() {
  return (
    <main className="flex h-full w-full items-start justify-center gap-16 px-8 pt-8">
      <CreateGame />
    </main>
  )
}

export default Page
