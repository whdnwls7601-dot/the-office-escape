export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  content: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "passive-aggressive-email-guide",
    title: "How to Write a Passive-Aggressive Email That Sounds Professional",
    excerpt:
      "Master the art of saying what you mean without saying what you mean — a survival guide for corporate email.",
    date: "2026-06-28",
    readTime: "6 min read",
    content: [
      "Every office worker eventually faces the same dilemma: you need to push back, express frustration, or decline something unreasonable — but you also need to keep your job. The solution, refined over decades of corporate culture, is the passive-aggressive professional email.",
      "The key is structure. Start with a warm opener: \"Thank you for bringing this to my attention\" or \"I appreciate you sharing your perspective.\" This signals cooperation while buying you time to deliver the real message.",
      "Next, use softening language. Replace \"This deadline is impossible\" with \"The proposed timeline presents certain constraints we should discuss.\" Swap \"You ignored my email\" for \"I wanted to follow up on my previous note to ensure alignment.\"",
      "The closing is equally important. End with \"Happy to circle back at your earliest convenience\" or \"Looking forward to finding a path forward together.\" You have declined, deferred, or criticized — but officially, you have been collaborative.",
      "Avoid exclamation marks, emoji, and anything in ALL CAPS. One well-placed \"Per my last email\" can convey volumes, but use it sparingly — it is the nuclear option of corporate communication.",
      "Our Corporate Tone Translator tool automates much of this process, but understanding the principles helps you edit the output to match your workplace culture. Every company has a different tolerance for directness.",
      "Remember: the goal is not deception. It is translation. You are converting honest frustration into language that keeps relationships intact while still protecting your boundaries. In the modern workplace, that is not just a skill — it is a survival mechanism.",
    ],
  },
  {
    slug: "wfh-vs-office-poll-results",
    title: "WFH vs. Office: What Workers Actually Choose When Money Is Involved",
    excerpt:
      "We analyzed thousands of dilemma votes to see what corporate workers pick when flexibility and pay collide.",
    date: "2026-06-21",
    readTime: "5 min read",
    content: [
      "The hybrid work debate is not really about productivity. Ask any office worker and they will tell you: it is about autonomy, commute time, and whether your manager can see your screen.",
      "In our Office Dilemmas feature, one scenario consistently generates the most engagement: \"WFH with a 20% pay cut\" versus \"Commute with a 10% raise.\" The results are revealing.",
      "Across tens of thousands of votes, a clear majority choose the commute with a raise — but not by as wide a margin as employers might expect. Roughly 40% of workers would accept a significant pay cut to stay remote. That is not a fringe opinion. That is nearly half your workforce.",
      "The implication for companies is straightforward. Flexibility has a monetary value to employees, and that value is higher than many compensation models assume. A 10% raise may not be enough to offset the cost of commuting, wardrobe, lunches, and lost time.",
      "Other dilemmas tell a similar story. Daily camera-on standups lose badly to async Slack updates. Hot desks lose to cubicles without windows — because at least a cubicle is yours. Workers are not asking for luxury. They are asking for dignity and control.",
      "If you are a manager reading this: the return-to-office mandate is not just a logistical decision. It is a negotiation. And your team is already voting with their preferences — one dilemma at a time.",
    ],
  },
  {
    slug: "surviving-standup-meetings",
    title: "Surviving Daily Standups: A Practical Guide for the Chronically Over-Scheduled",
    excerpt:
      "Standups were supposed to take 15 minutes. Here is how to survive when they become the longest meeting of your day.",
    date: "2026-06-14",
    readTime: "7 min read",
    content: [
      "The daily standup was invented to be short. Fifteen minutes, three questions, everyone aligned. Somewhere along the way, it became a 45-minute status report with screen sharing, tangents, and someone who treats \"any blockers?\" as an invitation to discuss their entire quarter.",
      "Rule one: prepare your update before the meeting. Three sentences maximum. What you did yesterday, what you are doing today, any blockers. Write it down. Read it. Stop talking.",
      "Rule two: never volunteer to go first. The first speaker sets the length for everyone else. Let the enthusiastic over-sharer go first. Your crisp update will feel refreshingly professional by comparison.",
      "Rule three: when someone asks a question that should be a separate meeting, say \"Happy to discuss offline.\" This is corporate code for \"that is not a standup topic\" and most people will respect it.",
      "Rule four: turn your camera off if your team allows it. Camera-on standups encourage performance. You start focusing on looking engaged rather than being concise. Audio-only keeps everyone honest.",
      "If you are a team lead, enforce the timer. Literally set a 15-minute calendar block and end the meeting when it expires. Unfinished updates carry to Slack. This is not rude — it is the entire point of the format.",
      "Our Meeting Block game is a love letter to everyone who has ever stacked tasks while muted in a standup. Sometimes the best survival strategy is a little humor — and a quick game before your manager walks by.",
    ],
  },
  {
    slug: "corporate-buzzwords-decoded",
    title: "Corporate Buzzwords Decoded: A Glossary for New Hires",
    excerpt:
      "Synergy, alignment, bandwidth — what do they actually mean? A honest translation guide for your first week.",
    date: "2026-06-07",
    readTime: "8 min read",
    content: [
      "Starting a new corporate job feels like learning a second language. Everyone speaks in buzzwords, and nodding along is easier than asking what \"circle back\" means. This glossary is your cheat sheet.",
      "Synergy: We are putting two teams in the same room and hoping they figure out who owns what.",
      "Alignment: Everyone pretends to agree so the meeting can end.",
      "Bandwidth: Do you have time for this? But said in a way that implies you should make time.",
      "Circle back: I am not dealing with this right now.",
      "Deep dive: A meeting that could have been an email, but longer.",
      "Move the needle: Do something that makes a number go up enough for a slide deck.",
      "Low-hanging fruit: Easy tasks we should have done six months ago.",
      "Pivot: We changed our minds but need it to sound strategic.",
      "Stakeholder: Someone who can say no but will not help you do the work.",
      "ASAP: There is no deadline, but the sender wants to feel urgent.",
      "Per my last email: I am losing patience and you should re-read what I already wrote.",
      "Let us take this offline: Stop talking about this in front of other people.",
      "Understanding these terms is half the battle. The other half is using them correctly yourself — which is exactly what our Corp-wordle and Reply Roulette games help you practice, in a low-stakes environment where the only consequence is a high score.",
    ],
  },
];

export function getPostBySlug(slug: string) {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
