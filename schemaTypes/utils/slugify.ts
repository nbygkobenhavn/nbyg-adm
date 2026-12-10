/**
 * Slug для URL: латиниця, цифри та дефіси.
 * Данські літери транслітеруються, а не видаляються
 * (раніше "vælger" ставало "vlger", "badeværelse" — "badevrelse").
 */
const DANISH_MAP: Record<string, string> = {
  æ: 'ae',
  ø: 'o',
  å: 'aa',
  é: 'e',
  ü: 'u',
  ö: 'o',
  ä: 'ae',
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[æøåéüöä]/g, (ch) => DANISH_MAP[ch] ?? '')
    .replace(/[^a-z0-9/\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}
