import { msg } from "gt-i18n";

const jokes = [
  msg("Born to six. Forced to seven."),
  msg("6 commits. 7 regrets."),
  msg("Line 67 knows what it did."),
  msg("Works on all 67 of my machines."),
  msg("6 bugs fixed. 7 new ones for free."),
  msg("My rubber duck just said 67."),
  msg("One hand on the diff. One hand on deploy."),
];

export function sixSevenJoke(index: number) {
  return jokes[index % jokes.length]!;
}

export function earnedGoldSticker(taps: number) {
  return taps > 0 && taps % jokes.length === 0;
}

export function endsWithSixSeven(text: string) {
  return /(?:6[ ./–-]?7|6️⃣ ?7️⃣|six(?:ty)?[ -]?seven|６７)$/i.test(text.slice(-12));
}
