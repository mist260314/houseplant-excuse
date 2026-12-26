import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plant's defence rests on one humiliating detail: somebody
// did come to water, faithfully, and chose the plastic fern.
// The sticky note sets the trap, the neighbour springs it, and
// "best-hydrated fake fern in history" is the wounded verdict
// the plant has been rehearsing in silence all holiday.
const LINE =
  "You left a sticky note saying 'water me,' your neighbour " +
  "watered the plastic plant twice, and I died of thirst " +
  "beside the best-hydrated fake fern in history.";

const MAX_CHARS = 200;

const RULES: ReadonlyArray<{ ok: (t: string) => boolean; why: string }> = [
  { ok: (t) => t.length > 0, why: "the excuse is empty" },
  { ok: (t) => t.length <= MAX_CHARS, why: `over ${MAX_CHARS} characters` },
  { ok: (t) => !/[\r\n]/.test(t), why: "must be one line" },
  { ok: (t) => t.trim() === t, why: "no surrounding whitespace" },
  {
    ok: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length === 1,
    why: "exactly one sentence",
  },
  {
    ok: (t) => !/https?:|www\.|@/.test(t),
    why: "no links or account names",
  },
  {
    ok: (t) => t.toLowerCase().includes("water"),
    why: "a houseplant excuse needs the watering that never came",
  },
  {
    ok: (t) => t.toLowerCase().includes("plastic plant"),
    why: "the plastic plant is the whole injustice",
  },
  {
    ok: (t) => t.toLowerCase().includes("died of thirst"),
    why: "the plant must actually plead its death",
  },
  {
    ok: (t) => t.toLowerCase().includes("twice"),
    why: "once is an accident, twice is a betrayal",
  },
];

function checkBrief(text: string): void {
  const broken = RULES.filter((rule) => !rule.ok(text)).map((rule) => rule.why);
  if (broken.length > 0) {
    throw new Error(`houseplant-excuse entry rejected: ${broken.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`houseplant-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
