import type { CommandHistory } from '../../domain/terminal/command-history';

export const DEFAULT_MAX_HISTORY_ENTRIES = 100;
const MINIMUM_HISTORY_ENTRIES = 1;
const EMPTY_PROMPT = '';

/**
 * Bash-like history: the cursor rests right after the newest entry
 * (the empty prompt) and moves back and forth through recorded inputs.
 */
export class InMemoryCommandHistory implements CommandHistory {
  private readonly recordedEntries: string[] = [];
  private navigationCursor = 0;

  constructor(private readonly maxEntries: number = DEFAULT_MAX_HISTORY_ENTRIES) {
    if (!Number.isInteger(maxEntries) || maxEntries < MINIMUM_HISTORY_ENTRIES) {
      throw new RangeError(`History capacity must be an integer >= ${MINIMUM_HISTORY_ENTRIES}.`);
    }
  }

  record(input: string): void {
    const entry = input.trim();
    const isRepeatedEntry = entry === this.recordedEntries.at(-1);

    if (entry !== EMPTY_PROMPT && !isRepeatedEntry) {
      this.recordedEntries.push(entry);
      this.discardEntriesBeyondCapacity();
    }
    this.moveCursorToPrompt();
  }

  previous(): string | undefined {
    if (this.recordedEntries.length === 0) {
      return undefined;
    }
    this.navigationCursor = Math.max(this.navigationCursor - 1, 0);
    return this.recordedEntries[this.navigationCursor];
  }

  next(): string | undefined {
    if (this.isCursorAtPrompt()) {
      return undefined;
    }
    this.navigationCursor += 1;
    return this.isCursorAtPrompt() ? EMPTY_PROMPT : this.recordedEntries[this.navigationCursor];
  }

  entries(): readonly string[] {
    return [...this.recordedEntries];
  }

  private discardEntriesBeyondCapacity(): void {
    while (this.recordedEntries.length > this.maxEntries) {
      this.recordedEntries.shift();
    }
  }

  private moveCursorToPrompt(): void {
    this.navigationCursor = this.recordedEntries.length;
  }

  private isCursorAtPrompt(): boolean {
    return this.navigationCursor >= this.recordedEntries.length;
  }
}
