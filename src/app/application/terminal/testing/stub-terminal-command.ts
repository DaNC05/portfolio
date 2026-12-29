import type { TerminalCommand } from '../../../domain/terminal/terminal-command';
import { EMPTY_COMMAND_RESULT } from '../../../domain/terminal/terminal-output';

/** Test-only factory: a valid command whose fields can be overridden per test. */
export function createStubCommand(overrides: Partial<TerminalCommand> = {}): TerminalCommand {
  return {
    name: 'stub',
    aliases: [],
    description: 'Stub command used in unit tests',
    execute: () => Promise.resolve(EMPTY_COMMAND_RESULT),
    ...overrides,
  };
}
