"use client";

import { useCallback, useEffect, useState } from "react";
import {
  getRankTitle,
  pickScenarioRound,
  type ReplyOption,
  type ReplyScenario,
} from "@/lib/data/reply-scenarios";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

type GamePhase = "idle" | "playing" | "feedback" | "over";

interface ReplyRouletteGameProps {
  onBack?: () => void;
}

export function ReplyRouletteGame({ onBack }: ReplyRouletteGameProps) {
  const [phase, setPhase] = useState<GamePhase>("idle");
  const [rounds, setRounds] = useState<ReplyScenario[]>([]);
  const [roundIndex, setRoundIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [selectedOption, setSelectedOption] = useState<ReplyOption | null>(
    null,
  );
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);

  const maxScore = rounds.length * 100;
  const currentRound = rounds[roundIndex];

  useEffect(() => {
    const stored = localStorage.getItem("reply-roulette-high-score");
    if (stored) setHighScore(Number(stored));
  }, []);

  const startGame = useCallback(() => {
    setRounds(pickScenarioRound());
    setRoundIndex(0);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setSelectedOption(null);
    setPhase("playing");
  }, []);

  const handlePick = useCallback(
    (option: ReplyOption) => {
      if (phase !== "playing" || !currentRound) return;

      setSelectedOption(option);
      const newScore = score + option.score;
      setScore(newScore);

      const isGreat = option.score >= 100;
      const newStreak = isGreat ? streak + 1 : 0;
      const newBest = Math.max(bestStreak, newStreak);
      setStreak(newStreak);
      setBestStreak(newBest);
      setPhase("feedback");
    },
    [bestStreak, currentRound, phase, score, streak],
  );

  const handleNext = useCallback(() => {
    if (roundIndex + 1 >= rounds.length) {
      const finalScore = score;
      setHighScore((prev) => {
        const next = Math.max(prev, finalScore);
        localStorage.setItem("reply-roulette-high-score", String(next));
        return next;
      });
      setPhase("over");
      return;
    }

    setRoundIndex((prev) => prev + 1);
    setSelectedOption(null);
    setPhase("playing");
  }, [roundIndex, rounds.length, score]);

  return (
    <Card className="overflow-hidden p-0">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Reply Roulette
          </h3>
          <p className="text-xs text-muted">
            Pick the most corporate-safe response to survive the workday.
          </p>
        </div>
        {onBack && (
          <Button variant="back" onClick={onBack} className="text-xs">
            ← Back
          </Button>
        )}
      </div>

      {phase !== "idle" && phase !== "over" && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border bg-surface/50 px-4 py-2 text-xs">
          <span>
            Round{" "}
            <strong className="text-foreground">
              {roundIndex + 1}/{rounds.length}
            </strong>
          </span>
          <span>
            Score: <strong className="font-mono text-accent">{score}</strong>
          </span>
          <span>
            Streak:{" "}
            <strong className="font-mono text-success">{streak}</strong>
          </span>
          <span>
            Best: <strong className="font-mono text-muted">{highScore}</strong>
          </span>
        </div>
      )}

      <div className="p-4">
        {phase === "idle" && (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-3xl">
              🎯
            </div>
            <div>
              <p className="text-base font-semibold text-foreground">
                Reply Roulette
              </p>
              <p className="mt-2 max-w-sm text-sm text-muted">
                5 workplace scenarios. Four replies each. Choose the one that
                sounds professional while secretly screaming inside.
              </p>
            </div>
            <Button onClick={startGame}>Start the workday</Button>
          </div>
        )}

        {(phase === "playing" || phase === "feedback") && currentRound && (
          <div className="space-y-4">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="mb-1 text-xs font-medium uppercase tracking-wide text-muted">
                Scenario
              </p>
              <p className="text-sm leading-relaxed text-foreground">
                {currentRound.situation}
              </p>
            </div>

            <div className="space-y-2">
              {currentRound.options.map((option, index) => {
                const isSelected = selectedOption === option;
                const showResult = phase === "feedback";
                const isBest = option.score === 100;

                let style =
                  "border-border bg-surface hover:border-accent/40 hover:bg-accent/5";
                if (showResult && isSelected) {
                  style = isBest
                    ? "border-success bg-success/10"
                    : "border-[#b59f3b] bg-[#b59f3b]/10";
                } else if (showResult && isBest) {
                  style = "border-success/50 bg-success/5";
                }

                return (
                  <button
                    key={index}
                    type="button"
                    disabled={phase === "feedback"}
                    onClick={() => handlePick(option)}
                    className={`w-full rounded-xl border p-4 text-left text-sm transition-all disabled:cursor-default ${style}`}
                  >
                    <span className="text-foreground">{option.text}</span>
                    {showResult && isSelected && (
                      <p className="mt-2 text-xs text-muted">
                        +{option.score} pts — {option.feedback}
                      </p>
                    )}
                    {showResult && !isSelected && isBest && (
                      <p className="mt-2 text-xs text-success">
                        Best answer (+100)
                      </p>
                    )}
                  </button>
                );
              })}
            </div>

            {phase === "feedback" && selectedOption && (
              <div className="flex justify-end">
                <Button onClick={handleNext}>
                  {roundIndex + 1 >= rounds.length
                    ? "See results"
                    : "Next scenario →"}
                </Button>
              </div>
            )}
          </div>
        )}

        {phase === "over" && (
          <div className="flex flex-col items-center gap-4 py-8 text-center">
            <p className="text-lg font-semibold text-foreground">
              Performance review complete
            </p>
            <p className="text-3xl font-bold text-accent">
              {score}
              <span className="text-base font-normal text-muted">
                {" "}
                / {maxScore}
              </span>
            </p>
            <p className="rounded-full bg-accent/15 px-4 py-1.5 text-sm font-medium text-accent">
              {getRankTitle(score, maxScore)}
            </p>
            {bestStreak > 0 && (
              <p className="text-xs text-muted">
                Best streak: {bestStreak} perfect replies
              </p>
            )}
            <div className="flex gap-3">
              <Button onClick={startGame}>Another quarter</Button>
              {onBack && (
                <Button variant="back" onClick={onBack}>
                  Back to arcade
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
