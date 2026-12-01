// Giai nen cac file nhi phan cua app Android (icon, splash, gradle-wrapper.jar)
// tu scripts/android-assets.json (base64) ve dung vi tri trong android/.
//
// Vi sao co file nay: GitHub App cua Muse chi day duoc file text len repo,
// khong day duoc file nhi phan. Toan bo file nhi phan cua thu muc android/
// (icon .webp, splash .png, gradle-wrapper.jar) duoc dong goi base64 vao
// scripts/android-assets.json (file text) roi tu dong giai nen o day.
//
// Chay tu dong sau `npm install` (xem "postinstall" trong package.json).
// Chay lai bat cu luc nao bang:  node scripts/unpack-android-assets.mjs
// Ghi de file cu, khong lam gi neu file dich da dung noi dung.
import { readFileSync, writeFileSync, mkdirSync, chmodSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifestPath = join(root, "scripts", "android-assets.json");

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
let done = 0;
for (const [rel, b64] of Object.entries(manifest)) {
  const dest = join(root, rel);
  const buf = Buffer.from(b64, "base64");
  mkdirSync(dirname(dest), { recursive: true });
  if (existsSync(dest)) {
    const cur = readFileSync(dest);
    if (createHash("sha256").update(cur).digest("hex") === createHash("sha256").update(buf).digest("hex")) continue;
  }
  writeFileSync(dest, buf);
  done++;
}
try { chmodSync(join(root, "android", "gradlew"), 0o755); } catch {}
console.log(`[android-assets] wrote ${done} file(s), ${Object.keys(manifest).length} total`);
