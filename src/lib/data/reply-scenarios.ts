export interface ReplyOption {
  text: string;
  score: number;
  feedback: string;
}

export interface ReplyScenario {
  id: string;
  situation: string;
  options: ReplyOption[];
}

export const REPLY_SCENARIOS: ReplyScenario[] = [
  {
    id: "friday-call",
    situation:
      "Your manager Slacks you at 4:55 PM Friday: 'Quick sync before the weekend?'",
    options: [
      {
        text: "No.",
        score: 5,
        feedback: "Honest, but career-limiting.",
      },
      {
        text: "Sure!",
        score: 40,
        feedback: "Enthusiastic. Your Friday is now theirs.",
      },
      {
        text: "Happy to connect — I'll propose Monday AM so we can give this proper focus.",
        score: 100,
        feedback: "Perfect dodge. Polite, firm, sounds proactive.",
      },
      {
        text: "Per my last email, I'm offline after 5.",
        score: 70,
        feedback: "Bold energy. HR may have notes.",
      },
    ],
  },
  {
    id: "scope-creep",
    situation:
      "A stakeholder adds 'just one small thing' that doubles the sprint scope.",
    options: [
      {
        text: "That's not in scope. Hard no.",
        score: 30,
        feedback: "Correct, but lacks the corporate velvet glove.",
      },
      {
        text: "Sounds great, we'll fit it in!",
        score: 10,
        feedback: "Your team will remember this forever.",
      },
      {
        text: "Happy to explore this — let's review capacity in our next planning sync and align on trade-offs.",
        score: 100,
        feedback: "Chef's kiss. Delays without refusing.",
      },
      {
        text: "LOL sure no problem 👍",
        score: 0,
        feedback: "Please never send this to a stakeholder.",
      },
    ],
  },
  {
    id: "reply-all",
    situation:
      "Someone hits Reply All to 847 people asking where the bathroom is.",
    options: [
      {
        text: "It's down the hall. Please stop replying all.",
        score: 50,
        feedback: "Helpful rage. Understandable.",
      },
      {
        text: "Removing myself from this thread.",
        score: 60,
        feedback: "Valid, but you could go bigger.",
      },
      {
        text: "Thanks for raising this — looping in Facilities for visibility. Please direct future building questions to helpdesk@company.com to keep inboxes clear.",
        score: 100,
        feedback: "You became the hero nobody asked for.",
      },
      {
        text: "Bathroom is on floor 3. Also I quit.",
        score: 5,
        feedback: "Memorable exit strategy.",
      },
    ],
  },
  {
    id: "credit-steal",
    situation:
      "Your director presents your slide deck and forgets to mention you built it.",
    options: [
      {
        text: "Actually that was mine.",
        score: 35,
        feedback: "True, but awkward in front of leadership.",
      },
      {
        text: "Great presentation!",
        score: 20,
        feedback: "Your therapist will hear about this.",
      },
      {
        text: "Glad the framework resonated — happy to walk the team through the underlying analysis offline.",
        score: 100,
        feedback: "Subtle credit reclaim. Executive-approved.",
      },
      {
        text: "[Reply with 👏 emoji only]",
        score: 15,
        feedback: "Passive acceptance unlocked.",
      },
    ],
  },
  {
    id: "pto-guilt",
    situation:
      "You're on PTO and get: 'Sorry to bother you on vacation — tiny question.'",
    options: [
      {
        text: "I'm on vacation. Please contact someone else.",
        score: 65,
        feedback: "Healthy boundary. Slightly cold.",
      },
      {
        text: "No worries! What's up?",
        score: 15,
        feedback: "Your vacation has left the chat.",
      },
      {
        text: "Thanks for reaching out — I'm OOO until the 12th. I've looped in [teammate] who can support in the interim.",
        score: 100,
        feedback: "Boundary + redirect. PTO protected.",
      },
      {
        text: "Per my out-of-office message...",
        score: 75,
        feedback: "Slightly spicy auto-reply energy.",
      },
    ],
  },
  {
    id: "meeting-optional",
    situation:
      "You're marked 'optional' on a 90-minute meeting with no agenda.",
    options: [
      {
        text: "Decline. No agenda = no me.",
        score: 70,
        feedback: "Based. Might need cover later.",
      },
      {
        text: "Accept. Maybe it'll be useful.",
        score: 25,
        feedback: "It will not be useful.",
      },
      {
        text: "Happy to contribute if there's a specific decision needed — could you share the agenda so I can confirm the best use of everyone's time?",
        score: 100,
        feedback: "Forces accountability without declining.",
      },
      {
        text: "I'll dial in muted doing other work.",
        score: 45,
        feedback: "The corporate classic.",
      },
    ],
  },
  {
    id: "urgent-asap",
    situation:
      "An email marked URGENT asks for a report due 'ASAP' (sent 3 weeks ago).",
    options: [
      {
        text: "You sent this three weeks ago. Not urgent.",
        score: 55,
        feedback: "Factually correct. Politically risky.",
      },
      {
        text: "On it! Will have it in an hour.",
        score: 20,
        feedback: "You rewarded bad planning.",
      },
      {
        text: "Thanks for the follow-up — reviewing timelines now and will share a realistic delivery date by EOD.",
        score: 100,
        feedback: "Reframes urgency without saying no.",
      },
      {
        text: "ASAP is not a date.",
        score: 40,
        feedback: "Philosophically sound. Practically bold.",
      },
    ],
  },
  {
    id: "team-building",
    situation:
      "HR mandates 'mandatory fun' team building on a Saturday morning.",
    options: [
      {
        text: "I have a conflict. Won't be there.",
        score: 50,
        feedback: "Direct. May end up on a list.",
      },
      {
        text: "Can't wait! Love team building!",
        score: 15,
        feedback: "They might put you in charge of the next one.",
      },
      {
        text: "Appreciate the initiative — Saturdays are tough for many folks. Would the team be open to a weekday lunch session instead?",
        score: 100,
        feedback: "Advocates for the team like a true middle manager.",
      },
      {
        text: "Is the fun also mandatory on weekends?",
        score: 35,
        feedback: "Valid question. Wrong audience.",
      },
    ],
  },
];

export const ROUNDS_PER_GAME = 5;

export function pickScenarioRound(): ReplyScenario[] {
  const shuffled = [...REPLY_SCENARIOS].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, ROUNDS_PER_GAME);
}

export function getRankTitle(score: number, maxScore: number) {
  const pct = score / maxScore;
  if (pct >= 0.95) return "Chief Alignment Officer";
  if (pct >= 0.8) return "Senior VP of Circumlocution";
  if (pct >= 0.6) return "Manager, Strategic Vagueness";
  if (pct >= 0.4) return "Associate, Reply-All Survivor";
  return "Intern, Emotional Honesty";
}
