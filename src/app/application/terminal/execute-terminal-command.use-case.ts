import type { CommandCatalog } from '../../domain/terminal/command-catalog';
import type { CommandHistory } from '../../domain/terminal/command-history';
import type { ParsedCommandInput } from '../../domain/terminal/parsed-command-input';
import type { CommandResult } from '../../domain/terminal/terminal-output';
import { createErrorResult, EMPTY_COMMAND_RESULT } from '../../domain/terminal/terminal-output';

import type { CommandInputParser } from './command-input-parser';
import { TerminalMessages } from './terminal-messages';

/**
 * Runs a raw terminal input end to end: parse, record in history, look up and execute.
 * Never throws: unknown commands and failing commands become friendly error results.
 */
export class ExecuteTerminalCommandUseCase {
  constructor(
    private readonly inputParser: CommandInputParser,
    private readonly commandCatalog: CommandCatalog,
    private readonly commandHistory: CommandHistory,
  ) {}

  async execute(rawInput: string): Promise<CommandResult> {
    const parsedInput = this.inputParser.parse(rawInput, this.commandCatalog);
    if (!parsedInput) {
      return EMPTY_COMMAND_RESULT;
    }

    this.commandHistory.record(rawInput);
    return this.runParsedCommand(parsedInput);
  }

  private async runParsedCommand(parsedInput: ParsedCommandInput): Promise<CommandResult> {
    const command = this.commandCatalog.findByName(parsedInput.commandName);
    if (!command) {
      return createErrorResult(TerminalMessages.commandNotFound(parsedInput.commandName));
    }

    try {
      return await command.execute({ arguments: parsedInput.arguments });
    } catch {
      return createErrorResult(TerminalMessages.commandFailed(parsedInput.commandName));
    }
  }
}
