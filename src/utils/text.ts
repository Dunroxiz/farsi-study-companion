/**
 * Normalizes Persian, Urdu, and English text for forgiving search matching:
 * - Strips Arabic/Persian/Urdu diacritics (harakat/erab) and tatweel
 * - Normalizes common Arabic/Persian letter variants (ي/ى→ی, ك→ک, آ/أ/إ→ا, ة→ه)
 * - Strips zero-width non-joiner (ZWNJ) so words match with or without it
 * - Lowercases and trims whitespace
 */
export function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640\u200C]/g, '')
    .replace(/[\u064A\u0649]/g, '\u06CC')
    .replace(/\u0643/g, '\u06A9')
    .replace(/[\u0622\u0623\u0625]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\s+/g, ' ')
    .trim()
}
