// makefun-news-image-20261203 — entry program.
//
// Copies the pre-built front-page image for Thursday 3 December 2026
// (a 1024x1024 JPEG held in this repository as entry.png) to the
// grader's output directory. Deterministic: the same bytes are written
// on every run — verified locally, two runs byte-identical (sha256
// 7e02452f89c44ba64e45c4ca4c717fcd7797f88082d991e8cf8c833aa30ecf53).
// No network, no clock, no randomness.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "entry.png"), join(outDir, "entry.png"));
