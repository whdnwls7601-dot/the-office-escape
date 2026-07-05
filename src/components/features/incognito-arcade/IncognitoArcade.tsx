"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/Card";
import { MeetingBlockGame } from "@/components/features/incognito-arcade/MeetingBlockGame";
import { ReplyRouletteGame } from "@/components/features/incognito-arcade/ReplyRouletteGame";
import { ScopeCreepGame } from "@/components/features/incognito-arcade/ScopeCreepGame";

type GameId = "roulette" | "tetris" | "snake";

const GAMES = [
  {
    id: "roulette" as const,
    name: "Reply Roulette",
    description: "Pick the most corporate reply",
    icon: "🎯",
  },
  {
    id: "tetris" as const,
    name: "Meeting Block",
    description: "Stack tasks before standup ends",
    icon: "🧱",
  },
  {
    id: "snake" as const,
    name: "Scope Creep",
    description: "Grow the project until it crashes",
    icon: "🐍",
  },
];

export function IncognitoArcade() {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);

  if (activeGame === "roulette") {
    return (
      <div className="space-y-6">
        <ReplyRouletteGame onBack={() => setActiveGame(null)} />
      </div>
    );
  }

  if (activeGame === "tetris") {
    return (
      <div className="space-y-6">
        <MeetingBlockGame onBack={() => setActiveGame(null)} />
      </div>
    );
  }

  if (activeGame === "snake") {
    return (
      <div className="space-y-6">
        <ScopeCreepGame onBack={() => setActiveGame(null)} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <CardHeader
        title="Incognito Arcade"
        description="Quick breaks disguised as productivity. Boss walks in? Hit Panic or double-tap Space."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game) => (
          <Card
            key={game.id}
            role="button"
            tabIndex={0}
            onClick={() => setActiveGame(game.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActiveGame(game.id);
              }
            }}
            className="flex cursor-pointer flex-col items-center justify-center border-accent/30 py-10 text-center transition-all hover:border-accent/60 hover:bg-accent/5"
          >
            <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface text-2xl">
              {game.icon}
            </div>
            <h3 className="text-sm font-semibold text-foreground">{game.name}</h3>
            <p className="mt-1 text-xs text-muted">{game.description}</p>
            <span className="mt-3 rounded-full bg-accent/15 px-3 py-1 text-xs text-accent">
              Play now
            </span>
          </Card>
        ))}
      </div>

      <Card className="bg-surface/50">
        <p className="text-center text-sm text-muted">
          All three games are live — click a card to play.
          <br />
          <span className="text-xs">
            High scores save locally. Supabase leaderboards coming later.
          </span>
        </p>
      </Card>
    </div>
  );
}
