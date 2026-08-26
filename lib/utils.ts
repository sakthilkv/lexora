import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const URL = "http://localhost:3001"

enum STATUS {
  WAITING,
  COUNTDOWN,
  GAME,
  GAMEOVER,
}
