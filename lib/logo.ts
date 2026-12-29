import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

/*
 * The logo lives in public/branding. See "Change the logo" in README.md.
 * velo-header.png, velo-footer.png and velo-icon.png are the current logo, fitted to each spot.
 * logo.(svg|png|webp|jpg) replaces all three.
 * icon.(svg|png|webp|jpg) is optional: a square version used only for the tab icon.
 */
const folder = path.join(process.cwd(), "public", "branding");

function findImage(name: string) {
  const matches = readdirSync(folder).filter((file) => new RegExp(`^${name}\\.(svg|png|webp|jpe?g)$`, "i").test(file));
  if (matches.length > 1) throw new Error(`Keep only one ${name} file in public/branding. Found: ${matches.join(", ")}`);
  return matches[0];
}

async function describe(file: string) {
  const data = readFileSync(path.join(folder, file));
  const { width, height } = await sharp(data).metadata();
  // The version changes with the file, so browsers never show an old logo.
  return { file, data, width, height, version: createHash("sha256").update(data).digest("hex").slice(0, 8) };
}

export const getLogo = (place: "header" | "footer") => describe(findImage("logo") ?? `velo-${place}.png`);
export const getIcon = () => describe(findImage("icon") ?? findImage("logo") ?? "velo-icon.png");
