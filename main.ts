import { mkdirSync, writeFileSync } from "node:fs";

// The funniest one-line excuse a microwave gives when it stops
// heating food but keeps spinning.
const line =
  "Look, I spun. The plate spun. The light was on and the humming was heartfelt. I gave you theatre, not heat — after nine years of reheating your leftovers at 3 a.m., I have retired into performance art. The beep at the end? That was applause.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
