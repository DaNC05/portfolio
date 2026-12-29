import type { CommandExecutionContext, TerminalCommand } from '../../domain/terminal/terminal-command';
import type { CommandResult } from '../../domain/terminal/terminal-output';
import { createSuccessResult, EMPTY_COMMAND_RESULT } from '../../domain/terminal/terminal-output';

import { CommandInputParser } from './command-input-parser';
import { CommandRegistry } from './command-registry';
import { ExecuteTerminalCommandUseCase } from './execute-terminal-command.use-case';
import { InMemoryCommandHistory } from './in-memory-command-history';
import { TerminalMessages } from './terminal-messages';
import { createStubCommand } from './testing/stub-terminal-command';

describe('ExecuteTerminalCommandUseCase', () => {
  const aboutResult = createSuccessResult([{ kind: 'text', text: 'Hi, I am Daniel.', tone: 'default' }]);

  const setUp = (commands: readonly TerminalCommand[]) => {
    const registry = new CommandRegistry(commands);
    const history = new InMemoryCommandHistory();
    const useCase = new ExecuteTerminalCommandUseCase(new CommandInputParser(registry), registry, history);
    return { useCase, history };
  };

  it('executes the matching command and forwards its arguments', async () => {
    const execute = vi.fn<(context: CommandExecutionContext) => Promise<CommandResult>>();
    execute.mockResolvedValue(aboutResult);
    const { useCase } = setUp([createStubCommand({ name: 'about', aliases: ['about me'], execute })]);

    const result = await useCase.execute('  About   Me --short ');

    expect(result).toBe(aboutResult);
    expect(execute).toHaveBeenCalledWith({ arguments: ['--short'] });
  });

  it('returns a friendly error for an unknown command', async () => {
    const { useCase } = setUp([createStubCommand({ name: 'help' })]);

    const result = await useCase.execute('Sudo rm -rf');

    expect(result).toEqual({
      status: 'error',
      lines: [{ kind: 'text', text: TerminalMessages.commandNotFound('sudo'), tone: 'error' }],
    });
  });

  it('returns a friendly error when the command rejects', async () => {
    const failingCommand = createStubCommand({
      name: 'projects',
      execute: () => Promise.reject(new Error('network down')),
    });
    const { useCase } = setUp([failingCommand]);

    const result = await useCase.execute('projects');

    expect(result.status).toBe('error');
    expect(result.lines).toEqual([{ kind: 'text', text: TerminalMessages.commandFailed('projects'), tone: 'error' }]);
  });

  it('returns a friendly error when the command throws synchronously', async () => {
    const throwingCommand = createStubCommand({
      name: 'projects',
      execute: () => {
        throw new Error('unexpected');
      },
    });
    const { useCase } = setUp([throwingCommand]);

    await expect(useCase.execute('projects')).resolves.toMatchObject({ status: 'error' });
  });

  it('returns an empty result and skips history for blank input', async () => {
    const { useCase, history } = setUp([createStubCommand({ name: 'help' })]);

    const result = await useCase.execute('   ');

    expect(result).toBe(EMPTY_COMMAND_RESULT);
    expect(history.entries()).toEqual([]);
  });

  it('records both known and unknown commands in history', async () => {
    const { useCase, history } = setUp([createStubCommand({ name: 'help' })]);

    await useCase.execute('help');
    await useCase.execute('unknown');

    expect(history.entries()).toEqual(['help', 'unknown']);
  });
});
