// Read the only input file as UTF-8 text.
// Split it on LF and spread each line into its Unicode code points.
// Spreading a string iterates its code points, so a character past U+FFFF stays whole instead of splitting into surrogate halves, and the empty piece after the final LF swaps to itself so the file shape is preserved.
// Exchange the characters at positions 0 and 1, 2 and 3, and so on.
// Join the lines back together with LF endings.
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputNames = readdirSync(inputDirectory).sort();
const inputName = inputNames[0];
const inputText = readFileSync(join(inputDirectory, inputName), "utf8");

const lines = inputText.split("\n");
const swappedLines: string[] = [];
for (const line of lines) {
  const characters = [...line];
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const firstCharacter = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = firstCharacter;
  }
  swappedLines.push(characters.join(""));
}

mkdirSync(outputDirectory, { recursive: true });
const outputName = inputName.endsWith(".in") ? inputName.slice(0, -3) + ".out" : inputName + ".out";
writeFileSync(join(outputDirectory, outputName), swappedLines.join("\n"), "utf8");
