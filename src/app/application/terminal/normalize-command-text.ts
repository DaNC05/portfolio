const WHITESPACE_SEQUENCE = /\s+/;
const SINGLE_SPACE = ' ';

/** Splits raw text into tokens, ignoring leading, trailing and repeated whitespace. */
export function tokenizeCommandText(rawText: string): string[] {
  const trimmedText = rawText.trim();
  return trimmedText === '' ? [] : trimmedText.split(WHITESPACE_SEQUENCE);
}

/** Canonical form used to compare command names: lowercase tokens joined by single spaces. */
export function normalizeCommandText(rawText: string): string {
  return tokenizeCommandText(rawText).join(SINGLE_SPACE).toLowerCase();
}
