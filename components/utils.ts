export function getRandomElement<T>(values: T[]): T | undefined {
  if (values.length === 0) {
    return undefined
  }

  return values[Math.floor(Math.random() * values.length)]
}

export function formatTime(time: any) {
  return time
}

export enum STATUS {
  WAITING,
  READY,
  COUNTDOWN,
  GAME,
  GAMEOVER,
}

// Source - https://stackoverflow.com/a
// Posted by broofa, modified by community. See post 'Timeline' for change history
// Retrieved 2026-01-09, License - CC BY-SA 4.0

export function generateUUID() {
  return "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (
      +c ^
      (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))
    ).toString(16)
  )
}
