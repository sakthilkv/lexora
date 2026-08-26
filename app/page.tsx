import {
  ArrowRight,
  Brain,
  Crown,
  Gamepad2,
  Globe2,
  Joystick,
  Puzzle,
  Swords,
  Trophy,
  Users,
  Zap,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import ThemeToggle from "@/components/ThemeToggle"

const games = [
  {
    title: "Wordle",
    description: "Guess the hidden word in six attempts.",
    icon: Brain,
    players: "1 Player",
    color: "bg-emerald-500",
  },
  {
    title: "Word Battle",
    description: "Build words faster than your opponent.",
    icon: Swords,
    players: "2 Players",
    color: "bg-red-500",
  },
  {
    title: "Word Chain",
    description: "Keep the chain alive with every word.",
    icon: Zap,
    players: "1–4 Players",
    color: "bg-amber-500",
  },
  {
    title: "Word Maze",
    description: "Find hidden words before time runs out.",
    icon: Puzzle,
    players: "1 Player",
    color: "bg-blue-500",
  },
]

const modes = [
  {
    title: "Solo",
    description: "Relax, practice and beat your personal best.",
    icon: Joystick,
  },
  {
    title: "PvE",
    description: "Challenge increasingly clever AI opponents.",
    icon: Brain,
  },
  {
    title: "PvP",
    description: "Compete against players from around the world.",
    icon: Swords,
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <span className="text-lg font-black">L</span>
            </div>
            <span className="text-xl font-bold tracking-tight">Lexora</span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
            <a
              href="#games"
              className="text-muted-foreground transition hover:text-foreground"
            >
              Games
            </a>
            <a
              href="#modes"
              className="text-muted-foreground transition hover:text-foreground"
            >
              Modes
            </a>
            <a
              href="#leaderboard"
              className="text-muted-foreground transition hover:text-foreground"
            >
              Leaderboard
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Sign in
            </Button>
            <Button>
              Play now
              <ArrowRight />
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,hsl(var(--primary)/0.12),transparent_55%)]" />

        <div className="mx-auto grid min-h-162.5 max-w-7xl items-center gap-16 px-6 py-20 lg:grid-cols-2">
          <div>
            <Badge
              variant="secondary"
              className="mb-6 rounded-full px-4 py-1.5"
            >
              <Globe2 className="mr-2 h-3.5 w-3.5" />A world of words
            </Badge>

            <h1 className="max-w-3xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
              Think.
              <br />
              <span className="text-primary">Play.</span>
              <br />
              Master words.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Lexora is a collection of competitive word games where vocabulary,
              speed and strategy collide.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="h-12 px-7">
                <Gamepad2 />
                Start playing
              </Button>

              <Button size="lg" variant="outline" className="h-12 px-7">
                Explore games
                <ArrowRight />
              </Button>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Play with friends
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="h-4 w-4" />
                Global rankings
              </div>
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4" />
                Fast matches
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative mx-auto aspect-square max-w-[480px]">
              <div className="absolute inset-10 rounded-[3rem] bg-primary/10 blur-3xl" />

              <Card className="absolute top-8 left-0 w-72 rotate-[-8deg] shadow-2xl">
                <CardContent className="p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-bold">WORDLE</span>
                    <Badge variant="outline">Daily</Badge>
                  </div>

                  <div className="grid grid-cols-5 gap-2">
                    {[
                      "L",
                      "E",
                      "A",
                      "R",
                      "N",
                      "W",
                      "O",
                      "R",
                      "D",
                      "S",
                      "C",
                      "H",
                      "A",
                      "I",
                      "N",
                    ].map((letter, index) => (
                      <div
                        key={index}
                        className={`flex aspect-square items-center justify-center rounded-md border text-sm font-bold ${
                          index < 5
                            ? "border-emerald-500 bg-emerald-500 text-white"
                            : "bg-muted"
                        }`}
                      >
                        {letter}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="absolute right-0 bottom-8 w-72 rotate-[7deg] shadow-2xl">
                <CardContent className="p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="font-bold">WORD BATTLE</span>
                    <Badge>LIVE</Badge>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                      <span className="font-medium">You</span>
                      <span className="font-black">840</span>
                    </div>

                    <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                      <span className="font-medium">Alex</span>
                      <span className="font-black">790</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="absolute top-1/2 left-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[2rem] bg-primary text-primary-foreground shadow-2xl">
                <span className="text-5xl font-black">L</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="games" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-sm font-semibold tracking-widest text-primary uppercase">
              Featured games
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Pick your game.
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              From quick daily puzzles to competitive battles, there is always
              another word waiting to be discovered.
            </p>
          </div>

          <Button variant="ghost" className="hidden sm:flex">
            View all
            <ArrowRight />
          </Button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {games.map((game) => {
            const Icon = game.icon

            return (
              <Card
                key={game.title}
                className="group cursor-pointer overflow-hidden transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <CardContent className="p-6">
                  <div
                    className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl text-white ${game.color}`}
                  >
                    <Icon className="h-6 w-6" />
                  </div>

                  <h3 className="text-xl font-bold">{game.title}</h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-muted-foreground">
                    {game.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {game.players}
                    </span>

                    <Button
                      size="sm"
                      variant="ghost"
                      className="group-hover:bg-primary group-hover:text-primary-foreground"
                    >
                      Play
                      <ArrowRight />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </section>

      <section id="modes" className="border-y bg-muted/30">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <p className="mb-2 text-sm font-semibold tracking-widest text-primary uppercase">
              Play your way
            </p>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Alone or against the world.
            </h2>
            <p className="mt-4 text-muted-foreground">
              Whether you want to relax with a puzzle or compete for the top
              spot, Lexora has a mode for you.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {modes.map((mode) => {
              const Icon = mode.icon

              return (
                <Card
                  key={mode.title}
                  className="bg-background transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-7">
                    <Icon className="mb-6 h-8 w-8 text-primary" />

                    <h3 className="text-xl font-bold">{mode.title}</h3>

                    <p className="mt-2 leading-7 text-muted-foreground">
                      {mode.description}
                    </p>

                    <Button variant="link" className="mt-4 px-0">
                      Explore mode
                      <ArrowRight />
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      <section id="leaderboard" className="mx-auto max-w-7xl px-6 py-24">
        <Card className="overflow-hidden border-0 bg-primary text-primary-foreground">
          <CardContent className="grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
            <div>
              <Badge variant="secondary" className="mb-5">
                <Crown className="mr-2 h-3.5 w-3.5" />
                Competitive
              </Badge>

              <h2 className="max-w-2xl text-3xl font-black tracking-tight sm:text-4xl">
                Think you're the best?
              </h2>

              <p className="mt-4 max-w-xl text-primary-foreground/70">
                Climb the leaderboard, build your streak and prove that your
                vocabulary belongs at the top.
              </p>

              <Button size="lg" variant="secondary" className="mt-7">
                View leaderboard
                <Trophy />
              </Button>
            </div>

            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-primary-foreground/10">
              <Trophy className="h-14 w-14" />
            </div>
          </CardContent>
        </Card>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-xs text-primary-foreground">
              L
            </div>
            Lexora
          </div>

          <p>Words. Games. Competition.</p>

          <p>© 2026 Lexora</p>
        </div>
      </footer>
    </main>
  )
}
