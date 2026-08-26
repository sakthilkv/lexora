export function getRandomElement<T>(values: T[]): T | undefined {
  if (values.length === 0) {
    return undefined
  }

  return values[Math.floor(Math.random() * values.length)]
}

export function formatTime(time: any) {
  return time
}
