import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Product } from "@/lib/constants";

/**
 * Sample files live in /samples as "<product slug>.xlsx" and go out by email
 * the moment someone asks. A dataset without a file is still sent by hand.
 *
 * The repository is public: a file here must have masked names and no phone
 * numbers, email addresses or other contact details.
 */
export async function loadSample(
  product: Product
): Promise<{ filename: string; content: Buffer } | null> {
  try {
    const content = await readFile(path.join(process.cwd(), "samples", `${product.slug}.xlsx`));
    return { filename: `${product.slug}-sample.xlsx`, content };
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") {
      console.error(`[SAMPLE] Could not read the ${product.slug} sample:`, err);
    }
    return null;
  }
}
