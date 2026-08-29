"use client"

import { useEffect, useState } from "react"
import confetti from "canvas-confetti"

import { Button } from "@/components/ui/button"
import Keyboard from "./Keyboard"
import { getRandomElement } from "@/components/utils"

type CellState = "empty" | "yes" | "maybe" | "no"

type CellProps = {
  state: CellState
  letter: string
}

type BoardProps = {
  disabled?: boolean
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

export default function Board({ disabled = false }: BoardProps) {
  const [words, setWords] = useState<string[]>([])
  const [answer, setAnswer] = useState(() => getRandomElement(words) || "NAVIA")

  const [board, setBoard] = useState<CellProps[][]>(createEmptyBoard)

  const [row, setRow] = useState(0)
  const [column, setColumn] = useState(0)

  const [guesses, setGuesses] = useState<string[]>([])
  const [, setWrong] = useState<string[]>([])

  const [gameOver, setGameOver] = useState(false)

  function handleKey(key: string) {
    if (disabled || gameOver) return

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

      const guess = board[row].map((cell) => cell.letter).join("")

      if (!words.includes(guess)) {
        return
      }

      setGuesses((prev) => [...prev, guess])

      setBoard((prev) => {
        const next = prev.map((row) => row.map((cell) => ({ ...cell })))

        const answerLetters = answer.split("")
        const used = Array(5).fill(false)

        for (let i = 0; i < 5; i++) {
          const letter = next[row][i].letter

          if (letter === answerLetters[i]) {
            next[row][i].state = "yes"
            used[i] = true
          }
        }

        for (let i = 0; i < 5; i++) {
          if (next[row][i].state === "yes") continue

          const letter = next[row][i].letter

          const index = answerLetters.findIndex(
            (answerLetter, j) => answerLetter === letter && !used[j]
          )

          if (index !== -1) {
            next[row][i].state = "maybe"
            used[index] = true
          } else {
            next[row][i].state = "no"
          }
        }

        return next
      })

      setWrong((prev) => [
        ...new Set([
          ...prev,
          ...guess.split("").filter((letter) => !answer.includes(letter)),
        ]),
      ])

      if (guess === answer) {
        setGameOver(true)

        confetti({
          particleCount: 150,
          spread: 100,
          origin: { y: 0.6 },
        })

        return
      }

      if (row === 5) {
        setGameOver(true)
        return
      }

      setRow((prev) => prev + 1)
      setColumn(0)
    }
  }
  useEffect(() => {
    async function loadWords() {
      const response = await fetch("/data/gi.txt")
      const text = await response.text()

      const wordList = text
        .split(/\r?\n/)
        .map((word) => word.trim().toUpperCase())
        .filter((word) => word.length === 5)

      setWords(wordList)
      setAnswer(getRandomElement(wordList) || "NAVIA")
    }

    loadWords()
  }, [])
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
  }, [row, column, gameOver, board, answer, disabled])

  function restartGame() {
    setBoard(createEmptyBoard())
    setRow(0)
    setColumn(0)
    setGuesses([])
    setWrong([])
    setGameOver(false)
    setAnswer(getRandomElement(words) || "CRANE")
  }

  const won = guesses.length > 0 && guesses[guesses.length - 1] === answer

  return (
    <div className="flex w-full flex-col items-center justify-center gap-6">
      {gameOver && (
        <div className="flex flex-col items-center gap-3">
          <div className="text-center">
            <p className="text-lg font-bold">
              {won ? "You won!" : "Game over"}
            </p>

            {!won && (
              <p className="text-sm text-muted-foreground">
                The answer was{" "}
                <span className="font-bold text-foreground">{answer}</span>
              </p>
            )}
          </div>

          <Button onClick={restartGame}>Play Again</Button>
        </div>
      )}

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
