import type { CommandCatalog } from '../../domain/terminal/command-catalog';
import type { ParsedCommandInput } from '../../domain/terminal/parsed-command-input';

import { normalizeCommandText, tokenizeCommandText } from './normalize-command-text';

const SINGLE_WORD_COMMAND_LENGTH = 1;

/**
 * Splits raw terminal input into command name and arguments.
 * Multi-word aliases (e.g. "about me") are resolved by the longest known prefix.
 * Stateless: the catalog is supplied on every call, so one instance can serve any catalog.
 */
export class CommandInputParser {
  /** Returns `undefined` when the input has no tokens (empty or whitespace only). */
  parse(rawInput: string, commandCatalog: CommandCatalog): ParsedCommandInput | undefined {
    const tokens = tokenizeCommandText(rawInput);
    if (tokens.length === 0) {
      return undefined;
    }

    const commandWordCount = this.findLongestKnownCommandWordCount(tokens, commandCatalog);
    return {
      commandName: normalizeCommandText(tokens.slice(0, commandWordCount).join(' ')),
      arguments: tokens.slice(commandWordCount),
    };
  }

  private findLongestKnownCommandWordCount(tokens: readonly string[], commandCatalog: CommandCatalog): number {
    for (let wordCount = tokens.length; wordCount > SINGLE_WORD_COMMAND_LENGTH; wordCount--) {
      const candidateName = tokens.slice(0, wordCount).join(' ');
      if (commandCatalog.findByName(candidateName)) {
        return wordCount;
      }
    }
    return SINGLE_WORD_COMMAND_LENGTH;
  }
}
