"use client";

import { useEffect, useMemo, useState } from "react";
import {
  getVotesStorageKey,
  getVotePercentages,
  getWeeklyDilemmas,
} from "@/lib/data/dilemmas";
import type { Dilemma } from "@/lib/types";
import {
  formatWeekLabel,
  getDaysUntilWeekRefresh,
  getWeekKey,
} from "@/lib/utils/week";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

function VoteBar({
  label,
  percentage,
  color,
  delay,
}: {
  label: string;
  percentage: number;
  color: string;
  delay: number;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-foreground">{label}</span>
        <span className="font-mono text-muted">{percentage}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-surface">
        <div
          className={`h-full rounded-full transition-all duration-700 ease-out ${color}`}
          style={{
            width: `${percentage}%`,
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  );
}

function DilemmaCard({
  dilemma,
  onVote,
  hasVoted,
}: {
  dilemma: Dilemma;
  onVote: (optionId: string) => void;
  hasVoted: boolean;
}) {
  const percentages = getVotePercentages(dilemma);

  return (
    <Card>
      <h3 className="mb-4 text-base font-semibold text-foreground">
        {dilemma.title}
      </h3>

      {!hasVoted ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {[dilemma.optionA, dilemma.optionB].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onVote(option.id)}
              className="group rounded-xl border border-border bg-surface p-4 text-left transition-all hover:border-accent/50 hover:bg-accent/5"
            >
              <span className="text-sm font-medium text-foreground group-hover:text-accent">
                {option.label}
              </span>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          <VoteBar
            label={dilemma.optionA.label}
            percentage={percentages.optionA}
            color="bg-accent"
            delay={0}
          />
          <VoteBar
            label={dilemma.optionB.label}
            percentage={percentages.optionB}
            color="bg-success"
            delay={150}
          />
          <p className="text-xs text-muted">
            {percentages.total.toLocaleString()} votes · Refreshes with next
            week&apos;s dilemmas
          </p>
        </div>
      )}
    </Card>
  );
}

function WeekBanner({
  weekKey,
  weekLabel,
  daysUntilRefresh,
}: {
  weekKey: string;
  weekLabel: string;
  daysUntilRefresh: number;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-accent">
          This week&apos;s dilemmas
        </p>
        <p className="text-sm text-foreground">{weekLabel}</p>
      </div>
      <div className="text-right text-xs text-muted">
        <p className="font-mono">{weekKey}</p>
        <p>
          {daysUntilRefresh === 0
            ? "New dilemmas tomorrow"
            : `New dilemmas in ${daysUntilRefresh} day${daysUntilRefresh === 1 ? "" : "s"}`}
        </p>
      </div>
    </div>
  );
}

export function OfficeDilemmas() {
  const weekKey = getWeekKey();
  const weekLabel = formatWeekLabel();
  const daysUntilRefresh = getDaysUntilWeekRefresh();
  const weeklyDilemmas = useMemo(
    () => getWeeklyDilemmas(weekKey),
    [weekKey],
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [votedDilemmas, setVotedDilemmas] = useState<Set<string>>(new Set());

  const currentDilemma = weeklyDilemmas[currentIndex];
  const hasVoted = currentDilemma
    ? votedDilemmas.has(currentDilemma.id)
    : false;

  useEffect(() => {
    const stored = localStorage.getItem(getVotesStorageKey(weekKey));
    setVotedDilemmas(stored ? new Set(JSON.parse(stored) as string[]) : new Set());
    setCurrentIndex(0);
  }, [weekKey]);

  function handleVote(optionId: string) {
    if (!currentDilemma) return;

    const next = new Set(votedDilemmas).add(currentDilemma.id);
    setVotedDilemmas(next);
    localStorage.setItem(
      getVotesStorageKey(weekKey),
      JSON.stringify([...next]),
    );
    void optionId;
  }

  function handleNext() {
    setCurrentIndex((prev) => (prev + 1) % weeklyDilemmas.length);
  }

  if (!currentDilemma) return null;

  return (
    <div className="space-y-6">
      <CardHeader
        title="Office Dilemmas"
        description="Pick your poison. See how your fellow corporate survivors voted."
      />

      <WeekBanner
        weekKey={weekKey}
        weekLabel={weekLabel}
        daysUntilRefresh={daysUntilRefresh}
      />

      <DilemmaCard
        dilemma={currentDilemma}
        onVote={handleVote}
        hasVoted={hasVoted}
      />

      <div className="flex items-center justify-between">
        <span className="text-xs text-muted">
          Dilemma {currentIndex + 1} of {weeklyDilemmas.length} this week
        </span>
        <Button variant="secondary" onClick={handleNext}>
          Next dilemma →
        </Button>
      </div>
    </div>
  );
}
