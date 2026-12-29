import { CommandInputParser } from './command-input-parser';
import { CommandRegistry } from './command-registry';
import { createStubCommand } from './testing/stub-terminal-command';

describe('CommandInputParser', () => {
  const createParser = (): CommandInputParser =>
    new CommandInputParser(
      new CommandRegistry([
        createStubCommand({ name: 'help' }),
        createStubCommand({ name: 'about', aliases: ['about me'] }),
        createStubCommand({ name: 'open' }),
      ]),
    );

  it('parses a single-word command without arguments', () => {
    expect(createParser().parse('help')).toEqual({ commandName: 'help', arguments: [] });
  });

  it('ignores the casing of the command name', () => {
    expect(createParser().parse('HeLp')?.commandName).toBe('help');
  });

  it('normalizes leading, trailing and repeated whitespace including tabs', () => {
    expect(createParser().parse('  about \t  me  ')).toEqual({ commandName: 'about me', arguments: [] });
  });

  it('separates a multi-word alias from its arguments', () => {
    expect(createParser().parse('About Me --verbose')).toEqual({
      commandName: 'about me',
      arguments: ['--verbose'],
    });
  });

  it('prefers the longest known command name', () => {
    expect(createParser().parse('about me')?.commandName).toBe('about me');
  });

  it('falls back to the shorter command when the longer prefix is unknown', () => {
    expect(createParser().parse('about you')).toEqual({ commandName: 'about', arguments: ['you'] });
  });

  it('preserves the original casing of arguments', () => {
    expect(createParser().parse('OPEN GitHub')).toEqual({ commandName: 'open', arguments: ['GitHub'] });
  });

  it('uses the first token as command name when nothing is known', () => {
    expect(createParser().parse('Foo bar')).toEqual({ commandName: 'foo', arguments: ['bar'] });
  });

  it.each(['', '   ', '\t \n'])('returns undefined for empty input %j', (emptyInput) => {
    expect(createParser().parse(emptyInput)).toBeUndefined();
  });
});
