/* eslint-disable no-undef */
/**
 * One-time asset downloader.
 *
 * Run this AFTER `npm install`, from the project root:
 *
 *    node scripts/download-assets.js
 *
 * It reads src/assets/assetsManifest.js and downloads every remote
 * image/lottie file into src/assets/images and src/assets/lottie
 * so the site works fully offline / with local assets.
 *
 * Requires Node 18+ (uses global fetch).
 */

import { images, lottieFiles } from "../src/assets/assetsManifest.js";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

async function downloadOne(url, destFile, destDir) {
  const dest = path.join(destDir, destFile);
  try {
    const res = await fetch(url, {
      headers: {
        // Some WordPress/CDN hosts block requests without a UA / referer
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36",
        Referer: "https://marketing.nians.com/digital-marketing/",
      },
    });
    if (!res.ok) {
      console.error(`FAILED (${res.status}): ${url}`);
      return false;
    }
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(dest, buf);
    console.log(`OK: ${destFile}`);
    return true;
  } catch (err) {
    console.error(`ERROR: ${url} -> ${err.message}`);
    return false;
  }
}

async function run() {
  const imagesDir = path.join(ROOT, "src/assets/images");
  const lottieDir = path.join(ROOT, "public/lottie");
  await mkdir(imagesDir, { recursive: true });
  await mkdir(lottieDir, { recursive: true });

  console.log(`Downloading ${images.length} images...`);
  for (const { url, file } of images) {
    await downloadOne(url, file, imagesDir);
  }

  console.log(`\nDownloading ${lottieFiles.length} lottie files...`);
  for (const { url, file } of lottieFiles) {
    await downloadOne(url, file, lottieDir);
  }

  console.log("\nDownloading favicon...");
  await downloadOne(
    "https://nians.com/wp-content/uploads/2025/09/nians-favicon.png",
    "favicon.png",
    path.join(ROOT, "public")
  );

  console.log("\nDone. If any items show FAILED/ERROR, re-run the script");
  console.log("(some hosts rate-limit) or manually save those files using");
  console.log("the URL shown into the matching folder/filename.");
}

run();
