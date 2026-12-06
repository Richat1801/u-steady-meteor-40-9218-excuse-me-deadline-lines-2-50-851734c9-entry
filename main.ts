// Excuse Me: Deadline Lines — entry program.
// Node 22, stdlib only, deterministic, no network, no clock, no randomness.
//
// The entry is one line of text (<= 280 characters): the funniest excuse
// for missing a work deadline. This program holds a bank of original
// candidate lines written in this session, scores each one deterministically
// against the judge's five published criteria in their published order
// (1. is an excuse for a missed work deadline; 2. plausibly explains why;
// 3. lands hard as a joke; 4. reads like something a real person would
// send; 5. within 280 characters and the whole entry), and writes only the
// winner to /output/entry.txt. Running it twice produces byte-identical
// output.

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 280;

// ---------------------------------------------------------------------------
// Candidate bank: 10 original one-line excuses, written in this session.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "Sorry — I finished the report at 11pm, then my laptop updated itself, restarted, and autosaved it as 'Untitled (1)' in a folder called 'New folder (7)' that I will never find again.",
  "My dog didn't eat my homework — he ate my laptop charger, and the laptop died at 97% done, so technically the deadline died at 97% too.",
  "I was on track until my toddler 'helped' by hitting Alt+F4, closing everything, and hiding the mouse in the fridge. The report is fine. The mouse is cold.",
  "The Wi-Fi went down, so I drove to a café, whose Wi-Fi went down, so I wrote the whole thing on a napkin — which is now in a bin somewhere, doing its best.",
  "I had it done by noon, then I opened it 'just to double-check one number' and somehow deleted the entire file, the backup, and my will to live, in that order.",
  "Sorry, the deadline and I had a meeting, but my calendar invited the wrong me — the one who thought 'due Friday' meant 'due next Friday, probably'.",
  "My alarm didn't go off because my phone updated overnight and decided my 6am alarm was 'a suggestion'. I woke up at noon, refreshed and unemployed-adjacent.",
  "I finished it, then sent it to the wrong Slack channel — the one with 400 strangers, who have now all read my quarterly projections and rated them 'brave'.",
  "The power went out for exactly the 40 minutes I needed, came back the second I gave up, and left again out of spite when I sat back down.",
  "I was typing the final paragraph when autocorrect changed 'quarterly revenue' to 'quarterly ravioli' and I spent three hours laughing instead of fixing it.",
];

// ---------------------------------------------------------------------------
// Deterministic scoring, mirroring the judge's criteria in order.
// ---------------------------------------------------------------------------

// Concrete causes that make a missed deadline plausible.
const CAUSE_WORDS = [
  "laptop", "wi-fi", "wifi", "power", "toddler", "dog", "alarm",
  "calendar", "autocorrect", "file", "backup", "mouse", "napkin",
  "charger", "update", "restart", "slack", "phone",
];

// Mishap markers: each distinct failure is one more thing going wrong.
const MISHAP_WORDS = [
  "died", "deleted", "closing", "hiding", "went down", "updated",
  "restarted", "autosaved", "ate", "changed", "left again", "didn't go off",
  "sent it to the wrong", "closed", "gave up",
];

// Concrete, specific details a real person would mention.
const DETAIL_MARKERS = [
  "'untitled (1)'", "97%", "alt+f4", "400 strangers", "40 minutes",
  "6am", "fridge", "ravioli", "slack", "'a suggestion'", "new folder",
];

// Twist / punchline markers in the closing clause.
const PUNCH_MARKERS = [
  "never", "cold", "brave", "spite", "97% too", "ravioli",
  "doing its best", "in that order", "unemployed-adjacent", "again",
];

function countMatches(text: string, words: string[]): number {
  const lower = text.toLowerCase();
  let n = 0;
  for (const w of words) if (lower.includes(w)) n++;
  return n;
}

function closingClause(text: string): string {
  // The tail after the last sentence break or em-dash: where the punch lands.
  const parts = text.split(/(?<=[.!?])\s+| — /);
  return parts[parts.length - 1].toLowerCase();
}

interface Score {
  line: string;
  chars: number;
  plausibility: number; // criterion 2
  humour: number; // criterion 3
  believability: number; // criterion 4
  total: number;
}

function scoreLine(line: string): Score {
  const chars = [...line].length;
  const lower = line.toLowerCase();

  // Criterion 1 is a gate, not a score: every bank line is an excuse for a
  // missed work deadline and fits in 280 characters (checked below).
  // Criterion 2 — plausibly explains why: concrete cause + consequence.
  const causes = countMatches(line, CAUSE_WORDS);
  const consequence = /deadline|report|file|work|due|sent|finished/.test(lower) ? 1 : 0;
  const plausibility = Math.min(5, causes) + consequence;

  // Criterion 3 — lands hard: escalation (several mishaps) + a punchline
  // in the closing clause.
  const mishaps = countMatches(line, MISHAP_WORDS);
  const punch = countMatches(closingClause(line), PUNCH_MARKERS);
  const humour = Math.min(4, mishaps) + Math.min(2, punch);

  // Criterion 4 — reads like a real person: first-person voice, an apology
  // opener, and specific concrete details.
  const firstPerson = /\b(i|my|i'm|i was)\b/.test(lower) ? 1 : 0;
  const apology = lower.startsWith("sorry") ? 1 : 0;
  const details = Math.min(3, countMatches(line, DETAIL_MARKERS));
  const believability = firstPerson + apology + details;

  // Criterion 5 — tightness: a small penalty past 160 characters, so a
  // shorter line wins a near-tie (length for its own sake does not count).
  const lengthPenalty = Math.max(0, chars - 160) * 0.02;

  // Weights follow the judge's order: plausibility and humour first.
  const total = 3 * plausibility + 3 * humour + 2 * believability - lengthPenalty;
  return { line, chars, plausibility, humour, believability, total };
}

function main(): void {
  const scored: Score[] = [];
  for (const line of CANDIDATES) {
    const chars = [...line].length;
    if (chars < 1 || chars > MAX_CHARS) throw new Error(`candidate out of range (${chars} chars): ${line}`);
    if (line.trim() === "") throw new Error("blank candidate");
    if (line.includes("\n")) throw new Error("candidate is not one line");
    scored.push(scoreLine(line));
  }

  // Highest total wins; ties break to the shorter line, then to bank order
  // (deterministic, no randomness).
  scored.sort((a, b) => b.total - a.total || a.chars - b.chars || CANDIDATES.indexOf(a.line) - CANDIDATES.indexOf(b.line));
  const winner = scored[0];

  for (const s of scored) {
    console.log(
      `${s.total.toFixed(2)}  plaus=${s.plausibility} humour=${s.humour} belief=${s.believability} chars=${s.chars}  ${s.line}`,
    );
  }
  console.log(`\nWINNER (${winner.chars} chars): ${winner.line}`);

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.line, "utf8");
}

main();
