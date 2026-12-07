import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest AI agent joke, six hours and $31.40 to learn one filename.
// The lesson cost $31.40. The lesson was in the first message all along.
const ENTRY = `The agent ran for 6 hours, spent $31.40, and its final message was "I was unable to complete the task, but here is what I learned." It learned the file is called config.yaml. I told it that in my first message.`;

const outDir = process.env.MAKEFUN_OUTPUT ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
