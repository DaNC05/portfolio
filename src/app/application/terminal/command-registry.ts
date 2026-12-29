import type { CommandCatalog } from '../../domain/terminal/command-catalog';
import type { TerminalCommand } from '../../domain/terminal/terminal-command';

import { DuplicateCommandNameError } from './duplicate-command-name-error';
import { normalizeCommandText } from './normalize-command-text';

/**
 * Command pattern registry: maps every normalized name and alias to its command.
 * New commands are added by passing new implementations, never by editing this class.
 */
export class CommandRegistry implements CommandCatalog {
  private readonly commandsByName = new Map<string, TerminalCommand>();
  private readonly registeredCommands: readonly TerminalCommand[];

  /**
   * @throws DuplicateCommandNameError when two names or aliases collide.
   * @throws Error when a name or alias is empty.
   */
  constructor(commands: readonly TerminalCommand[]) {
    commands.forEach((command) => this.register(command));
    this.registeredCommands = [...commands];
  }

  findByName(commandName: string): TerminalCommand | undefined {
    return this.commandsByName.get(normalizeCommandText(commandName));
  }

  listCommands(): readonly TerminalCommand[] {
    return this.registeredCommands;
  }

  private register(command: TerminalCommand): void {
    const normalizedNames = [command.name, ...command.aliases].map(normalizeCommandText);
    normalizedNames.forEach((normalizedName) => {
      if (normalizedName === '') {
        throw new Error(`Command names and aliases cannot be empty (command: "${command.name}").`);
      }
      if (this.commandsByName.has(normalizedName)) {
        throw new DuplicateCommandNameError(normalizedName);
      }
      this.commandsByName.set(normalizedName, command);
    });
  }
}
