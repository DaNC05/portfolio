import type { CommandCatalog } from '../../domain/terminal/command-catalog';
import type { ParsedCommandInput } from '../../domain/terminal/parsed-command-input';

import { normalizeCommandText, tokenizeCommandText } from './normalize-command-text';

const SINGLE_WORD_COMMAND_LENGTH = 1;

/**
 * Splits raw terminal input into command name and arguments.
 * Multi-word aliases (e.g. "about me") are resolved by the longest known prefix.
 */
export class CommandInputParser {
  constructor(private readonly commandCatalog: CommandCatalog) {}

  /** Returns `undefined` when the input has no tokens (empty or whitespace only). */
  parse(rawInput: string): ParsedCommandInput | undefined {
    const tokens = tokenizeCommandText(rawInput);
    if (tokens.length === 0) {
      return undefined;
    }

    const commandWordCount = this.findLongestKnownCommandWordCount(tokens);
    return {
      commandName: normalizeCommandText(tokens.slice(0, commandWordCount).join(' ')),
      arguments: tokens.slice(commandWordCount),
    };
  }

  private findLongestKnownCommandWordCount(tokens: readonly string[]): number {
    for (let wordCount = tokens.length; wordCount > SINGLE_WORD_COMMAND_LENGTH; wordCount--) {
      const candidateName = tokens.slice(0, wordCount).join(' ');
      if (this.commandCatalog.findByName(candidateName)) {
        return wordCount;
      }
    }
    return SINGLE_WORD_COMMAND_LENGTH;
  }
}
