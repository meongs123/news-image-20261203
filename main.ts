// news-image-20261203 — validator + copier (thin gate shim, stdlib only).
// Pre-rendered entry.png is committed in the repo; this file only verifies it
// and copies it to the make.fun output directory.
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url);
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(OUT_DIR, "entry.png");

function fail(msg: string): never {
  console.error(`main.ts: ${msg}`);
  process.exit(1);
}

const buf = readFileSync(SRC);
// 1. PNG signature (8 bytes)
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (!buf.subarray(0, 8).equals(PNG_SIG)) fail("entry.png is not a PNG (bad signature)");
// 2. 1 MiB cap
if (buf.length > 1048576) fail(`entry.png is ${buf.length} bytes, over the 1 MiB cap`);
// 3. header present + first chunk is 13-byte IHDR
if (buf.length < 33) fail("entry.png header too short");
if (buf.toString("latin1", 12, 16) !== "IHDR") fail("first chunk is not IHDR");
// 4. dimensions from IHDR must be <= 1024 x 1024
const w = buf.readUInt32BE(16);
const h = buf.readUInt32BE(20);
if (w > 1024 || h > 1024) fail(`dimensions ${w}x${h} exceed 1024x1024`);
// 5. IEND trailer must be present (last chunk: 4-byte length + "IEND" + CRC)
if (buf.toString("latin1", buf.length - 8, buf.length - 4) !== "IEND")
  fail("missing IEND trailer");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, DEST);
const out = statSync(DEST);
console.log(`entry.png (${buf.length} bytes, ${w}x${h}) -> ${DEST} (${out.size} bytes)`);
