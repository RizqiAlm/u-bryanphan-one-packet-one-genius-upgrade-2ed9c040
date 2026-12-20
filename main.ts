// One Packet, One Genius Upgrade — a single sentence for the chef judge.
// The upgrade: bloom the seasoning packet the way a Sichuan cook blooms
// chili and garlic, by pouring smoking oil over them so the aromatics
// fry in the bowl itself, then coat the drained noodles in that oil.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Pour smoking oil over garlic, chili flakes and the seasoning packet so it hisses and blooms, then toss in the drained noodles until every strand glistens, fragrant and clinging.";

function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1 to 180 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // The brief asks for exactly one sentence: a single closing period,
  // and no other sentence terminator hiding earlier in the line.
  if (!text.endsWith(".") || /[.!?]/.test(text.slice(0, -1))) {
    throw new Error("entry must be exactly one sentence");
  }
}

checkGate(SENTENCE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
