"use client"

import { ReactNode } from "react"
import { Delete, Lightbulb, CornerDownLeft } from "lucide-react"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type KeyBtnProps = {
  label: string
  handleKey: (key: string) => void
  icon?: ReactNode
  className?: string
}

function KeyBtn({ label, handleKey, icon, className }: KeyBtnProps) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => handleKey(label)}
      className={cn(
        "h-12 min-w-10 rounded-md px-2 select-none",
        "transition-all duration-75",
        "active:translate-y-0.5",
        className
      )}
    >
      {icon ?? label}
    </Button>
  )
}

type KeyboardProps = {
  handleKey: (key: string) => void
}

export default function Keyboard({ handleKey }: KeyboardProps) {
  const rows = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M"],
  ]

  return (
    <div className="flex w-fit flex-col gap-1.5 border bg-muted p-2.5">
      <div className="flex justify-center gap-1">
        {rows[0].map((key) => (
          <KeyBtn key={key} label={key} handleKey={handleKey} />
        ))}
      </div>

      <div className="flex justify-center gap-1 pl-4">
        {rows[1].map((key) => (
          <KeyBtn key={key} label={key} handleKey={handleKey} />
        ))}
      </div>

      <div className="flex justify-center gap-1">
        {rows[2].map((key) => (
          <KeyBtn key={key} label={key} handleKey={handleKey} />
        ))}

        <KeyBtn
          label="BACKSPACE"
          handleKey={handleKey}
          icon={<Delete className="size-4" />}
          className="min-w-14"
        />
      </div>

      <div className="flex justify-center gap-1">
        <KeyBtn
          label="HINT"
          handleKey={handleKey}
          icon={<Lightbulb className="size-4" />}
          className="min-w-14"
        />

        <KeyBtn label="SPACE" handleKey={handleKey} className="w-44" />

        <KeyBtn
          label="ENTER"
          handleKey={handleKey}
          icon={<CornerDownLeft className="size-4" />}
          className="min-w-14"
        />
      </div>
    </div>
  )
}
