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
  'You call it "family style" because nobody has to admit they ordered their own plate.',
  'The Michelin inspector isn\'t tasting your food, he\'s tasting your fear of him tasting your food.',
  'You said "it needs a little something" — you meant "I already know what\'s wrong and I\'m not telling you yet."',
  'Your sourdough starter is just flour and water with a name so you feel less bad about throwing away half of it every week.',
  'The "secret" in your grandmother\'s recipe is that she never measured anything, which means you can\'t fail — and she\'s the only one who can succeed.',
  'You didn\'t invite me to cook, you invited me to watch you cook and then tell you it was good.',
];

// Self-evaluation against the top-5 winners:
// #1 wins on specific noun (MSG) + second person + reversal (nostalgia vs salt).
// #4 wins on social reversal (rich people pretending) + table confrontation.
// #3 wins on metaphor (vote of no confidence) + direct address to the cook.
// Best candidate: #1 — it mirrors the winning formula most tightly:
//   concrete noun (MSG), second person ("your"), reversal (nostalgia vs salt),
//   and it sounds like something said at a dinner table, not a slogan.
const WINNER = CANDIDATES[0];

function main(): void {
  // Read any input file if present (deterministic: same input -> same output).
  let inputText = '';
  const inputFile = path.join(INPUT_DIR, 'input.txt');
  if (fs.existsSync(inputFile)) {
    inputText = fs.readFileSync(inputFile, 'utf-8');
  }

  // The entry is the winning candidate line; input does not change it
  // (deterministic output regardless of input).
  const output = WINNER;

  // Ensure output directory exists.
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  // Write the result.
  const outFile = path.join(OUTPUT_DIR, 'result.txt');
  fs.writeFileSync(outFile, output + '\n', 'utf-8');

  // Also write all candidates for transparency.
  const candFile = path.join(OUTPUT_DIR, 'candidates.txt');
  fs.writeFileSync(candFile, CANDIDATES.map((c, i) => `${i + 1}. ${c}`).join('\n') + '\n', 'utf-8');
}

main();
// revised in build pass 2: tightened output
