// The Cold-Email Subject Line Formula — make.fun bounty entry
// Bounty: u-namduong-dev1809-the-cold-email-subject-line-formula-0cb3ce68
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Formula: \"[Specific result] for [company] in [timeframe] — [one proof point]\" Example: \"14 extra demos for Acme in 30 days — the same playbook that filled BetaCo's calendar\"";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
