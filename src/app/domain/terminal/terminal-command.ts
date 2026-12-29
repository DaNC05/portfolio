import type { CommandResult } from './terminal-output';

export interface CommandExecutionContext {
  /** Arguments typed after the command name, with their original casing. */
  readonly arguments: readonly string[];
}

/**
 * Command pattern contract: each terminal command is a self-contained unit.
 * Adding a command means adding a new implementation, never editing a router.
 */
export interface TerminalCommand {
  readonly name: string;
  /** Alternative names; may contain multiple words, e.g. "about me". */
  readonly aliases: readonly string[];
  readonly description: string;
  execute(context: CommandExecutionContext): Promise<CommandResult>;
}
