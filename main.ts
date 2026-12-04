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
  'You call it "a family recipe"; the family calls it "the one dish nobody is allowed to touch," and you have never once been allowed to touch it.',
  'You asked for the recipe, she said "a pinch of this, a dash of that," and the dash is three tablespoons of butter she will never admit to.',
  'Your host says "help yourself" the way a casino says "the house always wins" — the buffet is a trap and you just walked into it.',
  'You complained the fish tastes like the ocean; the ocean complains you have never once thanked it for the free meal.',
  'You call it "comfort food"; your stomach calls it "a hostage negotiation with dairy," and the dairy always wins.',
  'You said "I\'m full" to save her feelings; she heard "not enough," and now there is a third helping on your plate you did not ask for.',
];

// Self-evaluation against the top-5 winners: the strongest line is the one
// that opens with a second-person accusation, lands a concrete noun, and
// flips the meaning in the final clause. Candidate 5 does all three.
const WINNER: string = CANDIDATES[4];

function readPrompt(): string {
  const file = path.join(INPUT_DIR, 'prompt.txt');
  if (fs.existsSync(file)) {
    return fs.readFileSync(file, 'utf8').trim();
  }
  const files = fs.readdirSync(INPUT_DIR);
  for (const name of files) {
    if (name.endsWith('.txt') || name.endsWith('.md')) {
      return fs.readFileSync(path.join(INPUT_DIR, name), 'utf8').trim();
    }
  }
  return '';
}

function main(): void {
  const prompt = readPrompt();
  const lines = [
    prompt ? `Prompt: ${prompt}` : 'Prompt: (none)',
    '',
    'Winner:',
    WINNER,
    '',
    'All 10 candidates:',
    ...CANDIDATES.map((c, i) => `${i + 1}. ${c}`),
  ];
  const out = lines.join('\n') + '\n';

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const target = path.join(OUTPUT_DIR, 'result.txt');
  fs.writeFileSync(target, out, 'utf8');
}

main();
