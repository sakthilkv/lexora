"use client"

type CellState = "empty" | "yes" | "maybe" | "no"

type CellProps = {
  state: CellState
  letter: string
}

type BoardProps = {
  guesses: string[]
  eval: string[]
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

export default function AutoBoard({ guesses, eval: evaluations }: BoardProps) {
  const board = createEmptyBoard()

  guesses.slice(0, 6).forEach((guess, rowIndex) => {
    const states = evaluations[rowIndex] ?? ""

    for (let columnIndex = 0; columnIndex < 5; columnIndex++) {
      board[rowIndex][columnIndex].letter = guess[columnIndex] ?? ""

      const state = states[columnIndex]

      if (state === "G") {
        board[rowIndex][columnIndex].state = "yes"
      } else if (state === "Y") {
        board[rowIndex][columnIndex].state = "maybe"
      } else if (state === "N") {
        board[rowIndex][columnIndex].state = "no"
      }
    }
  })

  return (
    <div className="flex w-full flex-col items-center justify-center">
      <div className="flex flex-col gap-2">
        {board.map((boardRow, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {boardRow.map((cell, cellIndex) => (
              <Cell key={cellIndex} letter={cell.letter} state={cell.state} />
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
