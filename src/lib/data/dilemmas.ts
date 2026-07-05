import type { Dilemma } from "@/lib/types";
import { getWeekKey, hashString, seededShuffle } from "@/lib/utils/week";

export const DILEMMA_POOL: Dilemma[] = [
  {
    id: "wfh-vs-commute",
    title: "The Hybrid Ultimatum",
    optionA: {
      id: "wfh-paycut",
      label: "WFH with 20% pay cut",
      votes: 2847,
    },
    optionB: {
      id: "commute-raise",
      label: "Commute with 10% raise",
      votes: 4123,
    },
  },
  {
    id: "meeting-vs-email",
    title: "The Calendar Crisis",
    optionA: {
      id: "daily-standup",
      label: "Daily 9 AM standup (camera on)",
      votes: 891,
    },
    optionB: {
      id: "async-updates",
      label: "Async Slack updates only",
      votes: 6234,
    },
  },
  {
    id: "open-office",
    title: "The Desk Dilemma",
    optionA: {
      id: "hot-desk",
      label: "Hot desk in open office",
      votes: 1567,
    },
    optionB: {
      id: "cubicle",
      label: "Permanent cubicle (no window)",
      votes: 2890,
    },
  },
  {
    id: "boss-gift",
    title: "The Holiday Gift Exchange",
    optionA: {
      id: "group-gift",
      label: "Chip in $50 for boss's gift",
      votes: 3421,
    },
    optionB: {
      id: "skip-gift",
      label: "Politely decline & risk judgment",
      votes: 5102,
    },
  },
  {
    id: "pto-tradeoff",
    title: "The PTO Paradox",
    optionA: {
      id: "unlimited-pto",
      label: "Unlimited PTO (culture discourages using it)",
      votes: 1923,
    },
    optionB: {
      id: "fixed-pto",
      label: "18 fixed PTO days + guilt-free policy",
      votes: 5841,
    },
  },
  {
    id: "salary-transparency",
    title: "The Compensation Reveal",
    optionA: {
      id: "open-salary",
      label: "Full salary transparency across the company",
      votes: 3712,
    },
    optionB: {
      id: "secret-salary",
      label: "Keep salaries private, negotiate alone",
      votes: 2654,
    },
  },
  {
    id: "work-week",
    title: "The Four-Day Gamble",
    optionA: {
      id: "four-day",
      label: "4-day work week, same pay",
      votes: 7120,
    },
    optionB: {
      id: "five-day-bonus",
      label: "5-day week with 15% annual bonus",
      votes: 4892,
    },
  },
  {
    id: "perks-pick",
    title: "The Perks Priority",
    optionA: {
      id: "free-lunch",
      label: "Free catered lunch every day",
      votes: 4521,
    },
    optionB: {
      id: "wfh-stipend",
      label: "$300/month WFH equipment stipend",
      votes: 3987,
    },
  },
  {
    id: "monitoring",
    title: "The Surveillance Trade",
    optionA: {
      id: "company-laptop",
      label: "Company laptop with activity monitoring",
      votes: 2104,
    },
    optionB: {
      id: "byod",
      label: "BYOD with $1,500 setup budget, no monitoring",
      votes: 6432,
    },
  },
  {
    id: "feedback-style",
    title: "The Review Ritual",
    optionA: {
      id: "annual-review",
      label: "One annual review decides your raise",
      votes: 1876,
    },
    optionB: {
      id: "continuous",
      label: "Continuous feedback, no annual review",
      votes: 5210,
    },
  },
  {
    id: "team-building-2",
    title: "The Morale Budget",
    optionA: {
      id: "team-offsite",
      label: "Mandatory team offsite in Vegas",
      votes: 2431,
    },
    optionB: {
      id: "cash-bonus",
      label: "$800 cash instead — no team events",
      votes: 6789,
    },
  },
  {
    id: "promotion-path",
    title: "The Ladder Gamble",
    optionA: {
      id: "fast-track",
      label: "Fast-track promotion in 1 year (80hr weeks)",
      votes: 1543,
    },
    optionB: {
      id: "slow-stable",
      label: "Slow promotion in 3 years (40hr weeks)",
      votes: 7021,
    },
  },
];

export const WEEKLY_DILEMMA_COUNT = 4;

export function getWeeklyDilemmas(
  weekKey: string = getWeekKey(),
  count = WEEKLY_DILEMMA_COUNT,
): Dilemma[] {
  const seed = hashString(weekKey);
  return seededShuffle(DILEMMA_POOL, seed).slice(0, count);
}

export function getVotePercentages(dilemma: Dilemma) {
  const total = dilemma.optionA.votes + dilemma.optionB.votes;
  return {
    optionA: Math.round((dilemma.optionA.votes / total) * 100),
    optionB: Math.round((dilemma.optionB.votes / total) * 100),
    total,
  };
}

export function getVotesStorageKey(weekKey: string) {
  return `office-dilemmas-votes-${weekKey}`;
}
