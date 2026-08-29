"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import Keyboard from "./Keyboard"

type CellState = "empty" | "yes" | "maybe" | "no"

type CellProps = {
  state: CellState
  letter: string
}

type BoardProps = {
  disabled?: boolean
  guesses?: string[]
  evaluations?: string[]
  onGuess: (guess: string) => void
}

function Cell({ state, letter }: CellProps) {
  const stateStyles: Record<CellState, string> = {
    empty: "border border-border bg-muted text-foreground",
    yes: "border-primary bg-secondary text-secondary-foreground",
    maybe: "border-accent bg-accent text-accent-foreground",
    no: "border border-border bg-muted text-muted-foreground",
  }

  return (
    <div
      className={`flex size-12 items-center justify-center text-xl font-bold sm:size-14 sm:text-2xl ${stateStyles[state]}`}
    >
      {letter}
    </div>
  )
}

function createEmptyBoard(): CellProps[][] {
  return Array.from({ length: 6 }, () =>
    Array.from({ length: 5 }, () => ({
      letter: "",
      state: "empty" as const,
    }))
  )
}

export default function Board({
  disabled = false,
  guesses = [],
  evaluations = [],
  onGuess,
}: BoardProps) {
  const [words, setWords] = useState<string[]>([])
  const [board, setBoard] = useState<CellProps[][]>(createEmptyBoard)

  const [row, setRow] = useState(0)
  const [column, setColumn] = useState(0)

  useEffect(() => {
    async function loadWords() {
      const response = await fetch("/data/valid-words.txt")
      const text = await response.text()

      const wordList = text
        .split(/\r?\n/)
        .map((word) => word.trim().toUpperCase())
        .filter((word) => word.length === 5)

      setWords(wordList)
    }

    loadWords()
  }, [])

  useEffect(() => {
    const next = createEmptyBoard()

    guesses.slice(0, 6).forEach((guess, rowIndex) => {
      const evaluation = evaluations[rowIndex] ?? ""

      for (let columnIndex = 0; columnIndex < 5; columnIndex++) {
        next[rowIndex][columnIndex].letter = guess.charAt(columnIndex)

        const state = evaluation.charAt(columnIndex)

        if (state === "G") {
          next[rowIndex][columnIndex].state = "yes"
        } else if (state === "Y") {
          next[rowIndex][columnIndex].state = "maybe"
        } else if (state === "N") {
          next[rowIndex][columnIndex].state = "no"
        }
      }
    })

    setBoard(next)
    setRow(Math.min(guesses.length, 5))
    setColumn(0)
  }, [guesses, evaluations])

  function handleKey(key: string) {
    if (disabled) return

    if (/^[A-Z]$/.test(key)) {
      if (column >= 5) return

      setBoard((prev) => {
        const next = prev.map((row) => row.map((cell) => ({ ...cell })))

        next[row][column].letter = key

        return next
      })

      setColumn((prev) => prev + 1)
      return
    }

    if (key === "BACKSPACE") {
      if (column <= 0) return

      setBoard((prev) => {
        const next = prev.map((row) => row.map((cell) => ({ ...cell })))

        next[row][column - 1].letter = ""

        return next
      })

      setColumn((prev) => prev - 1)
      return
    }

    if (key === "ENTER") {
      if (column !== 5) return
      if (row >= 6) return

      const guess = board[row].map((cell) => cell.letter).join("")

      if (!words.includes(guess)) return

      onGuess(guess)
    }
  }

  useEffect(() => {
    if (disabled) return

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement

      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return
      }

      if (!event.key) return

      handleKey(event.key.toUpperCase())
    }

    window.addEventListener("keydown", handleKeyDown)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [row, column, board, disabled, words])

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6">
      <div className="flex flex-col gap-2">
        {board.map((boardRow, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {boardRow.map((cell, cellIndex) => (
              <Cell key={cellIndex} letter={cell.letter} state={cell.state} />
            ))}
          </div>
        ))}
      </div>

      {!disabled && <Keyboard handleKey={handleKey} />}
    </div>
  )
}
