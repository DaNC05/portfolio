export interface ParsedCommandInput {
  /** Normalized command name (lowercase, single spaces), e.g. "about me". */
  readonly commandName: string;
  /** Remaining tokens, with their original casing preserved. */
  readonly arguments: readonly string[];
}
