import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

const files = {
  "icons-b64/favicon.ico.b64": "public/favicon.ico",
  "icons-b64/apple-touch-icon-v221.png.b64": "public/apple-touch-icon-v221.png",
  "icons-b64/icons-favicon-64.png.b64": "public/icons/favicon-64.png",
  "icons-b64/icons-icon-192.png.b64": "public/icons/icon-192.png",
  "icons-b64/icons-icon-512.png.b64": "public/icons/icon-512.png",
  "icons-b64/icons-icon-maskable-512.png.b64": "public/icons/icon-maskable-512.png",
};

for (const [src, dst] of Object.entries(files)) {
  const b64 = (await readFile(src, "utf8")).replace(/\s/g, "");
  await mkdir(dirname(dst), { recursive: true });
  await writeFile(dst, Buffer.from(b64, "base64"));
  console.log("wrote", dst);
}
