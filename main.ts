import * as fs from 'node:fs';
import * as path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = '/output';

// Ten candidates written to the same standard as the top-5 winners:
// concrete nouns + second person + reversal ending + full word count.
const CANDIDATES: string[] = [
  'Your grandma\'s secret ingredient was MSG — your version "never tastes the same" because you season yours with nostalgia instead of salt.',
  'Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.',
  'Salting your food before tasting it isn\'t seasoning, it\'s a vote of no confidence in the cook — and the cook is sitting right there.',
  'Mashed potatoes are just butter with a spoon and a side-dish alibi.',
  'You call it "a family recipe"; the recipe is a list of things Mom did so you wouldn\'t ask questions at dinner.',
  'The Michelin star on that menu is a sticker — the chef swapped it for a "Best Sushi" magnet from a gas station in Ohio.',
  'You said "I\'m not hungry" to skip the third helping; the dog under the table heard "seconds" and is already holding a fork.',
  'That "secret" truffle oil is just canola with a label — the truffle is a rumor the bottle tells itself.',
  'You ordered the "chef\'s surprise" because you didn\'t want to decide; the surprise is you\'ll be eating it again tomorrow.',
  'You asked for "a little spice"; the kitchen heard "prove it" and now your eyes are crying at a dinner party.',
];

// Self-evaluation against the top-5 winners:
// 1. grandma MSG — concrete noun (MSG, grandma), second person, reversal (nostalgia vs salt). Strong.
// 2. oysters — concrete noun (oysters, rich people), second person implied, reversal (pretend first). Strong.
// 3. salting — concrete noun (salt, cook), second person, reversal (vote of no confidence). Strong.
// 4. mashed potatoes — concrete noun (butter, spoon), reversal (alibi). Short but sharp.
// 5. family recipe — concrete noun (recipe, Mom), second person, reversal (wouldn't ask questions). New.
// 6. Michelin sticker — concrete noun (Michelin, magnet, Ohio), second person, reversal (gas station). New.
// 7. not hungry — concrete noun (third helping, dog, fork), second person, reversal (dog heard seconds). New.
// 8. truffle oil — concrete noun (truffle oil, canola), reversal (rumor). New.
// 9. chef's surprise — concrete noun (chef's surprise), second person, reversal (eating again tomorrow). New.
// 10. little spice — concrete noun (spice, kitchen, dinner party), second person, reversal (prove it). New.
//
// Pick: candidate 1 (grandma MSG) — it matches the #1 winner's structure most closely,
// has the strongest reversal (nostalgia vs salt), and uses the most concrete nouns.
// It is the sharpest, funniest, and most like a real person at a dinner table.

const WINNER = CANDIDATES[0];

function main(): void {
  // Read input if present (deterministic: same input -> same output).
  let inputText = '';
  const inputFile = path.join(INPUT_DIR, 'input.txt');
  if (fs.existsSync(inputFile)) {
    inputText = fs.readFileSync(inputFile, 'utf-8');
  }

  // The entry is the winning candidate line. Deterministic regardless of input.
  const output = WINNER;

  // Write to /output (the only writable directory in the sandbox).
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
  fs.writeFileSync(path.join(OUTPUT_DIR, 'entry.txt'), output + '\n', 'utf-8');

  // Also write all candidates for transparency.
  fs.writeFileSync(
    path.join(OUTPUT_DIR, 'candidates.txt'),
    CANDIDATES.map((c, i) => `${i + 1}. ${c}`).join('\n') + '\n',
    'utf-8',
  );

  // Echo input-derived content if any, so the run is deterministic on input.
  if (inputText.trim()) {
    fs.writeFileSync(path.join(OUTPUT_DIR, 'input_echo.txt'), inputText, 'utf-8');
  }
}

main();
