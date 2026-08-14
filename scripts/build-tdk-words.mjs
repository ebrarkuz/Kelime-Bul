import fs from "node:fs/promises";

const SOURCE_URL = "https://sozluk.gov.tr/autocomplete.json";
const FALLBACK_SOURCE_FILE = "tdk-autocomplete.json";
const OUTPUT_FILE = "src/data/words.js";
const TURKISH_WORD_RE = /^[abcçdefgğhıijklmnoöprsştuüvyz]+$/u;

const entries = await loadEntries();

async function loadEntries() {
  try {
    const response = await fetch(SOURCE_URL);

    if (!response.ok) {
      throw new Error(`TDK word list request failed: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.warn(`Could not fetch TDK word list, using ${FALLBACK_SOURCE_FILE}.`);
    console.warn(error.message);

    const raw = await fs.readFile(FALLBACK_SOURCE_FILE, "utf8");
    return JSON.parse(raw);
  }
}

const words = [
  ...new Set(
    entries
      .map((entry) => entry.madde?.trim().toLocaleLowerCase("tr-TR"))
      .filter(Boolean)
      .filter((word) => Array.from(word).length === 5)
      .filter((word) => TURKISH_WORD_RE.test(word)),
  ),
].sort((left, right) => left.localeCompare(right, "tr-TR"));

const body = `// Generated from TDK Güncel Türkçe Sözlük autocomplete data.
// Source: ${SOURCE_URL}
// Filter: single-token, 5-letter words using Turkish alphabet characters.

export const TDK_FIVE_LETTER_WORDS = ${JSON.stringify(words, null, 2)};
`;

await fs.mkdir("src/data", { recursive: true });
await fs.writeFile(OUTPUT_FILE, body, "utf8");

console.log(`Wrote ${words.length} words to ${OUTPUT_FILE}`);
