"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const GRID_SIZE = 20;
const CELL_SIZE = 18;
const TICK_MS = 140;

type Direction = "UP" | "DOWN" | "LEFT" | "RIGHT";
type Point = { x: number; y: number };

const DIRECTION_VECTORS: Record<Direction, Point> = {
  UP: { x: 0, y: -1 },
  DOWN: { x: 0, y: 1 },
  LEFT: { x: -1, y: 0 },
  RIGHT: { x: 1, y: 0 },
};

const OPPOSITE: Record<Direction, Direction> = {
  UP: "DOWN",
  DOWN: "UP",
  LEFT: "RIGHT",
  RIGHT: "LEFT",
};

const SCOPE_ITEMS = [
  "Jira ticket",
  "Quick fix",
  "One more sprint",
  "Stakeholder ask",
  "Nice-to-have",
  "Scope v2",
];

function randomPoint(exclude: Point[]): Point {
  let point: Point;
  do {
    point = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (exclude.some((p) => p.x === point.x && p.y === point.y));
  return point;
}

function createInitialState() {
  const head = { x: 10, y: 10 };
  return {
    snake: [head, { x: 9, y: 10 }, { x: 8, y: 10 }],
    direction: "RIGHT" as Direction,
    food: randomPoint([head, { x: 9, y: 10 }, { x: 8, y: 10 }]),
    score: 0,
    status: "idle" as "idle" | "playing" | "over",
  };
}

interface ScopeCreepGameProps {
  onBack?: () => void;
}

export function ScopeCreepGame({ onBack }: ScopeCreepGameProps) {
  const [gameState, setGameState] = useState(createInitialState);
  const [highScore, setHighScore] = useState(0);
  const [currentItem, setCurrentItem] = useState(SCOPE_ITEMS[0]);
  const directionRef = useRef<Direction>("RIGHT");
  const stateRef = useRef(gameState);

  useEffect(() => {
    stateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    const stored = localStorage.getItem("scope-creep-high-score");
    if (stored) setHighScore(Number(stored));
  }, []);

  const startGame = useCallback(() => {
    const initial = createInitialState();
    initial.status = "playing";
    directionRef.current = "RIGHT";
    stateRef.current = initial;
    setGameState(initial);
    setCurrentItem(SCOPE_ITEMS[0]);
  }, []);

  const endGame = useCallback((finalScore: number) => {
    setGameState((prev) => ({ ...prev, status: "over" }));
    setHighScore((prev) => {
      const next = Math.max(prev, finalScore);
      localStorage.setItem("scope-creep-high-score", String(next));
      return next;
    });
  }, []);

  useEffect(() => {
    if (gameState.status !== "playing") return;

    const interval = setInterval(() => {
      const current = stateRef.current;
      if (current.status !== "playing") return;

      const dir = directionRef.current;
      const vector = DIRECTION_VECTORS[dir];
      const head = current.snake[0];
      const nextHead = { x: head.x + vector.x, y: head.y + vector.y };

      const hitWall =
        nextHead.x < 0 ||
        nextHead.x >= GRID_SIZE ||
        nextHead.y < 0 ||
        nextHead.y >= GRID_SIZE;
      const hitSelf = current.snake.some(
        (segment) => segment.x === nextHead.x && segment.y === nextHead.y,
      );

      if (hitWall || hitSelf) {
        endGame(current.score);
        return;
      }

      const ateFood =
        nextHead.x === current.food.x && nextHead.y === current.food.y;
      const newSnake = [nextHead, ...current.snake];
      if (!ateFood) newSnake.pop();

      const newScore = ateFood ? current.score + 1 : current.score;
      const newFood = ateFood
        ? randomPoint(newSnake)
        : current.food;

      if (ateFood) {
        setCurrentItem(
          SCOPE_ITEMS[Math.floor(Math.random() * SCOPE_ITEMS.length)],
        );
      }

      const nextState = {
        ...current,
        snake: newSnake,
        food: newFood,
        score: newScore,
        direction: dir,
      };

      stateRef.current = nextState;
      setGameState(nextState);
    }, TICK_MS);

    return () => clearInterval(interval);
  }, [gameState.status, endGame]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const key = event.key.toLowerCase();
      const dirMap: Record<string, Direction> = {
        arrowup: "UP",
        w: "UP",
        arrowdown: "DOWN",
        s: "DOWN",
        arrowleft: "LEFT",
        a: "LEFT",
        arrowright: "RIGHT",
        d: "RIGHT",
      };

      const nextDir = dirMap[key];
      if (!nextDir) return;

      event.preventDefault();

      if (stateRef.current.status === "idle" || stateRef.current.status === "over") {
        startGame();
        directionRef.current = nextDir;
        return;
      }

      if (OPPOSITE[nextDir] !== directionRef.current) {
        directionRef.current = nextDir;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [startGame]);

  const canvasSize = GRID_SIZE * CELL_SIZE;

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Scope Creep</h3>
          <p className="text-xs text-muted">
            Collect scope items. Don&apos;t crash the project.
          </p>
        </div>
        {onBack && (
          <Button variant="back" onClick={onBack} className="text-xs">
            ← Back
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/50 px-4 py-2">
        <div className="flex gap-4 text-xs">
          <span>
            Scope:{" "}
            <strong className="font-mono text-accent">{gameState.score}</strong>
          </span>
          <span>
            Best:{" "}
            <strong className="font-mono text-success">{highScore}</strong>
          </span>
        </div>
        <span className="text-xs text-muted">
          Next: <span className="text-foreground">{currentItem}</span>
        </span>
      </div>

      <div className="flex flex-col items-center gap-4 p-4">
        <div
          className="relative rounded-lg border border-border bg-[#16181c]"
          style={{ width: canvasSize, height: canvasSize }}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }, (_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            const isHead =
              gameState.snake[0]?.x === x && gameState.snake[0]?.y === y;
            const bodyIndex = gameState.snake.findIndex(
              (s) => s.x === x && s.y === y,
            );
            const isBody = bodyIndex > 0;
            const isFood =
              gameState.food.x === x && gameState.food.y === y;

            let cellClass = "absolute bg-[#1e2126]";
            if (isHead) cellClass = "absolute rounded-sm bg-accent shadow-sm";
            else if (isBody)
              cellClass = `absolute rounded-sm ${
                bodyIndex % 2 === 0 ? "bg-accent/70" : "bg-accent/50"
              }`;
            else if (isFood)
              cellClass = "absolute rounded-full bg-success animate-pulse";

            return (
              <div
                key={i}
                className={cellClass}
                style={{
                  left: x * CELL_SIZE + 1,
                  top: y * CELL_SIZE + 1,
                  width: CELL_SIZE - 2,
                  height: CELL_SIZE - 2,
                }}
              />
            );
          })}

          {gameState.status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-background/80 backdrop-blur-sm">
              {gameState.status === "over" ? (
                <>
                  <p className="text-lg font-semibold text-danger">
                    Project crashed
                  </p>
                  <p className="text-sm text-muted">
                    Scope grew to {gameState.score} items
                  </p>
                </>
              ) : (
                <>
                  <p className="text-lg font-semibold text-foreground">
                    Scope Creep
                  </p>
                  <p className="max-w-[220px] text-center text-xs text-muted">
                    Eat feature requests. Grow the backlog. Don&apos;t hit the
                    walls — or yourself.
                  </p>
                </>
              )}
              <Button onClick={startGame}>
                {gameState.status === "over" ? "Retry sprint" : "Start sprint"}
              </Button>
              <p className="text-[10px] text-muted">
                Arrow keys or WASD to move
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-2 sm:hidden">
          {(
            [
              ["↑", "UP"],
              ["←", "LEFT"],
              ["↓", "DOWN"],
              ["→", "RIGHT"],
            ] as const
          ).map(([label, dir]) => (
            <button
              key={dir}
              type="button"
              onClick={() => {
                if (gameState.status !== "playing") startGame();
                if (OPPOSITE[dir] !== directionRef.current) {
                  directionRef.current = dir;
                }
              }}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-sm hover:bg-surface-hover"
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
