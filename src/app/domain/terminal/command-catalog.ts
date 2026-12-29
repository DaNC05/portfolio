import type { TerminalCommand } from './terminal-command';

/** Read-only lookup of the commands available in the terminal. */
export interface CommandCatalog {
  /** Finds a command by name or alias. Implementations must ignore casing and extra spaces. */
  findByName(commandName: string): TerminalCommand | undefined;
  /** Every registered command exactly once, regardless of how many aliases it has. */
  listCommands(): readonly TerminalCommand[];
}
