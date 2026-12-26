// A Cat Secretly Running a Christmas Bakery — make.fun entry packager.
// Copies entry.jpg (next to this file) into MAKEFUN_OUTPUT_DIR (default
// output/), after validating that it is a 1024x1024 JPEG. Prints JSON.
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.jpg");
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR || join(here, "output"));
const destination = join(outputDir, "entry.jpg");

function fail(message) {
  console.error(JSON.stringify({ ok: false, error: message }));
  process.exit(1);
}

if (!existsSync(source)) fail(`entry.jpg not found next to main.ts: ${source}`);

const buf = readFileSync(source);
if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) {
  fail("entry.jpg is not a JPEG: missing FF D8 start-of-image marker");
}

// Walk JPEG segments to the Start Of Frame (SOF0/SOF1/SOF2) for dimensions.
let width = 0;
let height = 0;
let offset = 2;
while (offset + 9 < buf.length) {
  if (buf[offset] !== 0xff) fail(`corrupt JPEG: expected marker at byte ${offset}`);
  const marker = buf[offset + 1];
  if (marker === 0xd9) break; // end of image
  if (marker >= 0xd0 && marker <= 0xd7) { offset += 2; continue; } // restart markers, no payload
  const segmentLength = buf.readUInt16BE(offset + 2);
  if (segmentLength < 2) fail(`corrupt JPEG: bad segment length at byte ${offset}`);
  if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
    height = buf.readUInt16BE(offset + 5);
    width = buf.readUInt16BE(offset + 7);
    break;
  }
  offset += 2 + segmentLength;
}
if (!width || !height) fail("could not read JPEG dimensions: no SOF segment found");
if (width !== 1024 || height !== 1024) {
  fail(`expected a 1024x1024 image, got ${width}x${height}`);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, destination);

// Verify the copy landed intact: same byte size as the validated source.
const sourceBytes = buf.length;
const outputBytes = statSync(destination).size;
if (outputBytes !== sourceBytes) {
  fail(`copy verification failed: source is ${sourceBytes} bytes but ${destination} is ${outputBytes} bytes; re-run or check disk space/permissions for ${outputDir}`);
}

console.log(JSON.stringify({
  ok: true,
  title: "A Cat Secretly Running a Christmas Bakery",
  source,
  destination,
  format: "jpeg",
  width,
  height,
  bytes: outputBytes,
  sizeVerified: true,
}, null, 2));
