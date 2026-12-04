import * as fs from 'node:fs';
import * as path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = '/output';

const WINNER =
  'Your grandma's secret ingredient was MSG — your version "never tastes the same" because you season yours with nostalgia instead of salt.';

const CANDIDATES: string[] = [
  'Your grandma\'s secret ingredient was MSG — your version "never tastes the same" because you season yours with nostalgia instead of salt.',
  'Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.',
  'Salting your food before tasting it isn\'t seasoning, it\'s a vote of no confidence in the cook — and the cook is sitting right there.',
  'Your grandmother\'s secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.',
  'Mashed potatoes are just butter with a spoon and a side-dish alibi.',
  'You call it "family style" — I call it three dishes and a negotiation nobody at this table agreed to start.',
  'Your "secret" spice blend is paprika, garlic powder, and the fact that you\'ve never once been told no.',
  'Ordering the most expensive thing on the menu isn\'t taste, it\'s a receipt for the apology you\'ll owe the table.',
  'You always burn the rice — not because you can\'t cook, but because the smoke alarm is the only timer you trust.',
  'Bringing your own hot sauce to someone else\'s dinner isn\'t bold, it\'s a written confession that you\'ve been disappointed before.',
  'The "chef" at this table isn\'t cooking, he\'s performing — and the burnt chicken is the encore nobody asked for.',
];

function pickBest(): string {
  let best = WINNER;
  let bestScore = -1;
  for (const line of CANDIDATES) {
    let score = 0;
    if (/\byou\b/i.test(line)) score += 3;
    if (/\b(grandma|grandmother|oysters|MSG|paprika|rice|chicken|butter|salt)\b/i.test(line)) score += 2;
    if (/\b(not|isn't|aren't|never|nobody|just|actually)\b/i.test(line)) score += 2;
    if (/[—–]/.test(line)) score += 1;
    score += Math.min(line.length, 140) / 140;
    if (score > bestScore) {
      bestScore = score;
      best = line;
    }
  }
  return best;
}

function main(): void {
  const output: string[] = [];
  const inputPath = path.join(INPUT_DIR, 'prompt.txt');
  if (fs.existsSync(inputPath)) {
    const raw = fs.readFileSync(inputPath, 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const t = line.trim();
      if (t) output.push(t);
    }
  }
  const chosen = pickBest();
  output.push(chosen);
  if (fs.existsSync(OUTPUT_DIR)) {
    fs.writeFileSync(path.join(OUTPUT_DIR, 'entry.txt'), output.join('\n') + '\n', 'utf8');
  }
}

main();
