"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const COLS = 10;
const ROWS = 20;
const CELL = 22;
const DROP_MS = 800;
const STANDUP_SECONDS = 120;

type PieceType = "I" | "O" | "T" | "S" | "Z" | "J" | "L";

const PIECE_COLORS: Record<PieceType, string> = {
  I: "bg-cyan-400",
  O: "bg-yellow-400",
  T: "bg-purple-400",
  S: "bg-green-400",
  Z: "bg-red-400",
  J: "bg-blue-400",
  L: "bg-orange-400",
};

const PIECE_LABELS: Record<PieceType, string> = {
  I: "1:1",
  O: "Sync",
  T: "TBD",
  S: "Slid",
  Z: "Zoom",
  J: "Jira",
  L: "Late",
};

const SHAPES: Record<PieceType, number[][][]> = {
  I: [
    [
      [0, 0, 0, 0],
      [1, 1, 1, 1],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 0, 1, 0],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
      [0, 0, 1, 0],
    ],
  ],
  O: [
    [
      [0, 1, 1, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
  T: [
    [
      [0, 1, 0, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 0, 0],
      [0, 1, 1, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [1, 1, 1, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 0, 0],
      [1, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
  S: [
    [
      [0, 1, 1, 0],
      [1, 1, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [1, 0, 0, 0],
      [1, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
  Z: [
    [
      [1, 1, 0, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 0, 0],
      [1, 1, 0, 0],
      [1, 0, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
  J: [
    [
      [1, 0, 0, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 1, 0],
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [1, 1, 1, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [1, 1, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
  L: [
    [
      [0, 0, 1, 0],
      [1, 1, 1, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 1, 1, 0],
      [0, 0, 0, 0],
    ],
    [
      [1, 1, 1, 0],
      [1, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
    ],
    [
      [1, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 0, 0],
    ],
  ],
};

type Cell = { type: PieceType } | null;
type Board = Cell[][];

interface ActivePiece {
  type: PieceType;
  rotation: number;
  x: number;
  y: number;
}

type GameStatus = "idle" | "playing" | "over";

function createEmptyBoard(): Board {
  return Array.from({ length: ROWS }, () =>
    Array.from({ length: COLS }, () => null),
  );
}

function randomPieceType(): PieceType {
  const types: PieceType[] = ["I", "O", "T", "S", "Z", "J", "L"];
  return types[Math.floor(Math.random() * types.length)];
}

function getMatrix(piece: ActivePiece) {
  const rotations = SHAPES[piece.type];
  return rotations[piece.rotation % rotations.length];
}

function collides(board: Board, piece: ActivePiece, offsetX = 0, offsetY = 0) {
  const matrix = getMatrix(piece);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (!matrix[row][col]) continue;
      const boardX = piece.x + col + offsetX;
      const boardY = piece.y + row + offsetY;
      if (boardX < 0 || boardX >= COLS || boardY >= ROWS) return true;
      if (boardY >= 0 && board[boardY][boardX]) return true;
    }
  }
  return false;
}

function mergePiece(board: Board, piece: ActivePiece): Board {
  const next = board.map((row) => [...row]);
  const matrix = getMatrix(piece);
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      if (!matrix[row][col]) continue;
      const boardY = piece.y + row;
      const boardX = piece.x + col;
      if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
        next[boardY][boardX] = { type: piece.type };
      }
    }
  }
  return next;
}

function clearLines(board: Board) {
  const remaining = board.filter((row) => row.some((cell) => cell === null));
  const cleared = ROWS - remaining.length;
  while (remaining.length < ROWS) {
    remaining.unshift(Array.from({ length: COLS }, () => null));
  }
  return { board: remaining, cleared };
}

function spawnPiece(): ActivePiece {
  return {
    type: randomPieceType(),
    rotation: 0,
    x: 3,
    y: 0,
  };
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

interface MeetingBlockGameProps {
  onBack?: () => void;
}

export function MeetingBlockGame({ onBack }: MeetingBlockGameProps) {
  const [board, setBoard] = useState<Board>(createEmptyBoard);
  const [piece, setPiece] = useState<ActivePiece | null>(null);
  const [status, setStatus] = useState<GameStatus>("idle");
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [timeLeft, setTimeLeft] = useState(STANDUP_SECONDS);
  const [highScore, setHighScore] = useState(0);
  const [endReason, setEndReason] = useState("");

  const boardRef = useRef(board);
  const pieceRef = useRef(piece);
  const statusRef = useRef(status);
  const scoreRef = useRef(score);

  useEffect(() => {
    boardRef.current = board;
  }, [board]);
  useEffect(() => {
    pieceRef.current = piece;
  }, [piece]);
  useEffect(() => {
    statusRef.current = status;
  }, [status]);
  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    const stored = localStorage.getItem("meeting-block-high-score");
    if (stored) setHighScore(Number(stored));
  }, []);

  const endGame = useCallback((reason: string, finalScore: number) => {
    setStatus("over");
    setEndReason(reason);
    setHighScore((prev) => {
      const next = Math.max(prev, finalScore);
      localStorage.setItem("meeting-block-high-score", String(next));
      return next;
    });
  }, []);

  const lockPiece = useCallback(() => {
    const currentPiece = pieceRef.current;
    if (!currentPiece) return;

    const merged = mergePiece(boardRef.current, currentPiece);
    const { board: clearedBoard, cleared } = clearLines(merged);

    let newScore = scoreRef.current;
    if (cleared > 0) {
      newScore =
        scoreRef.current +
        cleared * 100 +
        (cleared >= 2 ? cleared * 50 : 0);
      scoreRef.current = newScore;
      setScore(newScore);
      setLines((prev) => prev + cleared);
    }

    const nextPiece = spawnPiece();
    if (collides(clearedBoard, nextPiece)) {
      setBoard(clearedBoard);
      endGame("Backlog overflow — standup still ongoing.", newScore);
      return;
    }

    setBoard(clearedBoard);
    setPiece(nextPiece);
    pieceRef.current = nextPiece;
    boardRef.current = clearedBoard;
  }, [endGame]);

  const movePiece = useCallback(
    (dx: number, dy: number, rotate = false) => {
      if (statusRef.current !== "playing" || !pieceRef.current) return false;

      let next: ActivePiece = {
        ...pieceRef.current,
        x: pieceRef.current.x + dx,
        y: pieceRef.current.y + dy,
      };

      if (rotate) {
        const rotations = SHAPES[next.type];
        next = {
          ...next,
          rotation: (next.rotation + 1) % rotations.length,
        };
      }

      if (collides(boardRef.current, next)) {
        if (dy > 0) lockPiece();
        return false;
      }

      pieceRef.current = next;
      setPiece(next);
      return true;
    },
    [lockPiece],
  );

  const startGame = useCallback(() => {
    const freshBoard = createEmptyBoard();
    const firstPiece = spawnPiece();
    boardRef.current = freshBoard;
    pieceRef.current = firstPiece;
    statusRef.current = "playing";
    setBoard(freshBoard);
    setPiece(firstPiece);
    setStatus("playing");
    setScore(0);
    setLines(0);
    scoreRef.current = 0;
    setTimeLeft(STANDUP_SECONDS);
    setEndReason("");
  }, []);

  useEffect(() => {
    if (status !== "playing") return;

    const dropTimer = setInterval(() => {
      movePiece(0, 1);
    }, DROP_MS);

    return () => clearInterval(dropTimer);
  }, [status, movePiece]);

  useEffect(() => {
    if (status !== "playing") return;

    const countdown = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          endGame(
            "Standup ended — decent stack for one sprint.",
            scoreRef.current,
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [status, endGame]);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (statusRef.current !== "playing") {
        if (
          ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(
            event.key,
          )
        ) {
          startGame();
        }
        return;
      }

      switch (event.key) {
        case "ArrowLeft":
          event.preventDefault();
          movePiece(-1, 0);
          break;
        case "ArrowRight":
          event.preventDefault();
          movePiece(1, 0);
          break;
        case "ArrowDown":
          event.preventDefault();
          movePiece(0, 1);
          break;
        case "ArrowUp":
          event.preventDefault();
          movePiece(0, 0, true);
          break;
        case " ":
          event.preventDefault();
          while (movePiece(0, 1)) {
            /* hard drop */
          }
          break;
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [movePiece, startGame]);

  const displayBoard = board.map((row) => [...row]);
  if (piece && status === "playing") {
    const matrix = getMatrix(piece);
    for (let row = 0; row < 4; row++) {
      for (let col = 0; col < 4; col++) {
        if (!matrix[row][col]) continue;
        const boardY = piece.y + row;
        const boardX = piece.x + col;
        if (
          boardY >= 0 &&
          boardY < ROWS &&
          boardX >= 0 &&
          boardX < COLS
        ) {
          displayBoard[boardY][boardX] = { type: piece.type };
        }
      }
    }
  }

  const canvasWidth = COLS * CELL;
  const canvasHeight = ROWS * CELL;

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Meeting Block
          </h3>
          <p className="text-xs text-muted">
            Stack tasks before standup ends. Clear rows to survive.
          </p>
        </div>
        {onBack && (
          <Button variant="back" onClick={onBack} className="text-xs">
            ← Back
          </Button>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/50 px-4 py-2 text-xs">
        <span>
          Score: <strong className="font-mono text-accent">{score}</strong>
        </span>
        <span>
          Lines: <strong className="font-mono text-foreground">{lines}</strong>
        </span>
        <span>
          Standup:{" "}
          <strong
            className={`font-mono ${timeLeft <= 30 ? "text-danger" : "text-success"}`}
          >
            {formatTime(timeLeft)}
          </strong>
        </span>
        <span>
          Best: <strong className="font-mono text-muted">{highScore}</strong>
        </span>
      </div>

      <div className="flex flex-col items-center gap-4 p-4">
        <div
          className="relative rounded-lg border border-border bg-[#16181c]"
          style={{ width: canvasWidth, height: canvasHeight }}
        >
          {displayBoard.map((row, rowIndex) =>
            row.map((cell, colIndex) => (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={`absolute rounded-sm border border-black/20 ${
                  cell ? PIECE_COLORS[cell.type] : "bg-[#1e2126]"
                }`}
                style={{
                  left: colIndex * CELL + 1,
                  top: rowIndex * CELL + 1,
                  width: CELL - 2,
                  height: CELL - 2,
                }}
                title={cell ? PIECE_LABELS[cell.type] : undefined}
              />
            )),
          )}

          {status !== "playing" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-lg bg-background/85 backdrop-blur-sm">
              {status === "over" ? (
                <>
                  <p className="text-lg font-semibold text-danger">
                    Standup over
                  </p>
                  <p className="max-w-[240px] text-center text-sm text-muted">
                    {endReason}
                  </p>
                  <p className="text-sm">
                    Final score:{" "}
                    <strong className="text-accent">{score}</strong>
                  </p>
                </>
              ) : (
                <>
                  <p className="text-lg font-semibold text-foreground">
                    Meeting Block
                  </p>
                  <p className="max-w-[240px] text-center text-xs text-muted">
                    {STANDUP_SECONDS / 60}-minute standup. Stack meeting blocks,
                    clear full rows, don&apos;t let the backlog overflow.
                  </p>
                </>
              )}
              <Button onClick={startGame}>
                {status === "over" ? "Next standup" : "Join standup"}
              </Button>
              <p className="text-[10px] text-muted">
                ← → move · ↑ rotate · ↓ drop · Space hard drop
              </p>
            </div>
          )}
        </div>

        <div className="flex gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => movePiece(-1, 0)}
            className="h-10 w-10 rounded-lg border border-border bg-surface text-sm"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => movePiece(0, 0, true)}
            className="h-10 w-10 rounded-lg border border-border bg-surface text-sm"
          >
            ↻
          </button>
          <button
            type="button"
            onClick={() => movePiece(1, 0)}
            className="h-10 w-10 rounded-lg border border-border bg-surface text-sm"
          >
            →
          </button>
          <button
            type="button"
            onClick={() => movePiece(0, 1)}
            className="h-10 w-10 rounded-lg border border-border bg-surface text-sm"
          >
            ↓
          </button>
        </div>
      </div>
    </Card>
  );
}
