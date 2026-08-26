"use client"

import { HelpCircle, BarChart3, Settings } from "lucide-react"

import { Button } from "@/components/ui/button"
import ThemeToggle from "./ThemeToggle"

export default function Header() {
  return (
    <header className="flex w-full justify-center px-4">
      <div className="mt-5 mb-5 flex w-full max-w-2xl items-center gap-1 rounded-xl border bg-background p-2 shadow-sm">
        <span className="mr-auto px-3 text-xl font-bold tracking-tight text-foreground">
          Lexora
        </span>

        <Button variant="ghost" size="icon" aria-label="How to play">
          <HelpCircle />
        </Button>

        <Button variant="ghost" size="icon" aria-label="Statistics">
          <BarChart3 />
        </Button>

        <Button variant="ghost" size="icon" aria-label="Settings">
          <Settings />
        </Button>

        <ThemeToggle />
      </div>
    </header>
  )
}
