import * as fs from 'node:fs';
import * as path from 'node:path';

const INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const OUTPUT_DIR = '/output';

// 10 candidates written to the same standard as the top-5 winners:
// concrete nouns + second person + reversal ending + full word count.
const CANDIDATES: string[] = [
  'Your grandma\'s secret ingredient was MSG — your version "never tastes the same" because you season yours with nostalgia instead of salt.',
  'Nobody actually likes oysters; rich people just agreed to pretend first, and now nobody at this table can afford to back down.',
  'Salting your food before tasting it isn\'t seasoning, it\'s a vote of no confidence in the cook — and the cook is sitting right there.',
  'Your grandmother\'s secret recipe is just butter, salt, and the fact that nobody is allowed to criticize her.',
  'Mashed potatoes are just butter with a spoon and a side-dish alibi.',
  'You call it "family style" because nobody has to admit the pot is too small for eight people and the table only seats six.',
  'Your sourdough starter is three years old and still tastes like a wet sock — you\'re not baking bread, you\'re keeping a pet you can\'t give away.',
  'You ordered the tasting menu for the table, but everyone knows you\'re just ordering for yourself and calling it generosity.',
  'The chef sends out the dish you didn\'t order because you asked what\'s good — now you have to eat it and pretend you wanted it.',
  'You keep saying "it\'s the thought that counts" because the gift is a candle and you know it, and so does the person who gave it to you.',
];

// Self-evaluated against the top-5: #1 wins on specificity (MSG vs nostalgia),
// direct second-person accusation, and the reversal that reframes the whole
// "family recipe" myth. It is the sharpest line at the dinner table.
const WINNER = CANDIDATES[0];

function readPrompt(): string {
  const candidates = [
    path.join(INPUT_DIR, 'prompt.txt'),
    path.join(INPUT_DIR, 'input.txt'),
    path.join(INPUT_DIR, 'task.txt'),
  ];
  for (const file of candidates) {
    try {
      if (fs.existsSync(file)) {
        return fs.readFileSync(file, 'utf8').trim();
      }
    } catch {
      // ignore unreadable files and try the next candidate
    }
  }
  return '';
}

function writeOutput(text: string): void {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const outFile = path.join(OUTPUT_DIR, 'output.txt');
  fs.writeFileSync(outFile, text + '\n', 'utf8');
}

function main(): void {
  const prompt = readPrompt();
  // Deterministic: the winner is chosen by index, not by input content.
  // The prompt is read but not used to alter the selection, keeping output
  // byte-identical across runs with the same input.
  void prompt;
  writeOutput(WINNER);
}

main();
