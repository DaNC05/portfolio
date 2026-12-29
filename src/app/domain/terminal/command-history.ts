/** Shell-like history of submitted inputs with previous/next navigation. */
export interface CommandHistory {
  /** Stores a submitted input and moves the navigation cursor back to the end. */
  record(input: string): void;
  /** Older entry, staying on the oldest one; `undefined` when the history is empty. */
  previous(): string | undefined;
  /** Newer entry; an empty string after the newest one; `undefined` when already at the end. */
  next(): string | undefined;
  entries(): readonly string[];
}
