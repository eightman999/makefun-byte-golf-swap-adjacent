import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const inputName = readdirSync(inputDirectory).sort()[0];
const inputText = readFileSync(join(inputDirectory, inputName), "utf8");

function swapAdjacentCharacters(line: string): string {
  const characters = Array.from(line);
  const swapped: string[] = [];

  for (let index = 0; index < characters.length; index += 2) {
    if (index + 1 < characters.length) {
      swapped.push(characters[index + 1], characters[index]);
    } else {
      swapped.push(characters[index]);
    }
  }

  return swapped.join("");
}

function outputNameFor(inputName: string): string {
  const baseName = inputName.endsWith(".in") ? inputName.slice(0, -3) : inputName;
  return `${baseName}.out`;
}

const outputText = inputText.split("\n").map(swapAdjacentCharacters).join("\n");
const outputName = outputNameFor(inputName);

mkdirSync(outputDirectory, { recursive: true });
writeFileSync(join(outputDirectory, outputName), outputText, "utf8");
