import fs from "node:fs";
import path from "node:path";
import { site, type ImageSlotKey } from "@/content/site";

export type ImageManifest = Record<ImageSlotKey, string | null>;

/**
 * Server-only. Checks /public/images at build time so missing photos fall
 * back to illustrations without ever requesting a 404.
 */
export function getImageManifest(): ImageManifest {
  const dir = path.join(process.cwd(), "public", "images");
  const out = {} as ImageManifest;
  for (const key of Object.keys(site.images) as ImageSlotKey[]) {
    const file = site.images[key].file;
    out[key] = fs.existsSync(path.join(dir, file)) ? `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/images/${file}` : null;
  }
  return out;
}
