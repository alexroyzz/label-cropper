import { copyFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const worker = require.resolve("pdfjs-dist/build/pdf.worker.min.mjs");

await copyFile(worker, resolve(root, "public/pdf.worker.min.mjs"));
