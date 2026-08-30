"use client"

import { useEffect, useState } from "react"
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

export default function Board({
  disabled = false,
  guesses = [],
  evaluations = [],
  onGuess,
}: BoardProps) {
  const [words, setWords] = useState<string[]>([])
  const [currentGuess, setCurrentGuess] = useState("")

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

  function handleKey(key: string) {
    if (disabled) return

    if (/^[A-Z]$/.test(key)) {
      if (currentGuess.length >= 5) return

      setCurrentGuess((prev) => prev + key)
      return
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((prev) => prev.slice(0, -1))
      return
    }

    if (key === "ENTER") {
      if (currentGuess.length !== 5) return
      if (!words.includes(currentGuess)) return

      onGuess(currentGuess)
      setCurrentGuess("")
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
  }, [disabled, currentGuess, words])

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6">
      <div className="flex flex-col gap-2">
        {Array.from({ length: 6 }).map((_, rowIndex) => {
          const guess = guesses[rowIndex] ?? ""
          const evaluation = evaluations[rowIndex] ?? ""

          const isCurrentRow = rowIndex === guesses.length

          return (
            <div key={rowIndex} className="flex gap-2">
              {Array.from({ length: 5 }).map((_, columnIndex) => {
                let letter = guess.charAt(columnIndex)
                let state: CellState = "empty"

                if (evaluation.charAt(columnIndex) === "G") {
                  state = "yes"
                } else if (evaluation.charAt(columnIndex) === "Y") {
                  state = "maybe"
                } else if (evaluation.charAt(columnIndex) === "N") {
                  state = "no"
                }

                if (isCurrentRow) {
                  letter = currentGuess.charAt(columnIndex)
                }

                return <Cell key={columnIndex} letter={letter} state={state} />
              })}
            </div>
          )
        })}
      </div>

      {!disabled && <Keyboard handleKey={handleKey} />}
    </div>
  )
}
