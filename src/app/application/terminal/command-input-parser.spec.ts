import { CommandInputParser } from './command-input-parser';
import { CommandRegistry } from './command-registry';
import { createStubCommand } from './testing/stub-terminal-command';

describe('CommandInputParser', () => {
  const commandCatalog = new CommandRegistry([
    createStubCommand({ name: 'help' }),
    createStubCommand({ name: 'about', aliases: ['about me'] }),
    createStubCommand({ name: 'open' }),
  ]);
  const parse = (rawInput: string): ReturnType<CommandInputParser['parse']> =>
    new CommandInputParser().parse(rawInput, commandCatalog);

  it('parses a single-word command without arguments', () => {
    expect(parse('help')).toEqual({ commandName: 'help', arguments: [] });
  });

  it('ignores the casing of the command name', () => {
    expect(parse('HeLp')?.commandName).toBe('help');
  });

  it('normalizes leading, trailing and repeated whitespace including tabs', () => {
    expect(parse('  about \t  me  ')).toEqual({ commandName: 'about me', arguments: [] });
  });

  it('separates a multi-word alias from its arguments', () => {
    expect(parse('About Me --verbose')).toEqual({
      commandName: 'about me',
      arguments: ['--verbose'],
    });
  });

  it('prefers the longest known command name', () => {
    expect(parse('about me')?.commandName).toBe('about me');
  });

  it('falls back to the shorter command when the longer prefix is unknown', () => {
    expect(parse('about you')).toEqual({ commandName: 'about', arguments: ['you'] });
  });

  it('preserves the original casing of arguments', () => {
    expect(parse('OPEN GitHub')).toEqual({ commandName: 'open', arguments: ['GitHub'] });
  });

  it('uses the first token as command name when nothing is known', () => {
    expect(parse('Foo bar')).toEqual({ commandName: 'foo', arguments: ['bar'] });
  });

  it.each(['', '   ', '\t \n'])('returns undefined for empty input %j', (emptyInput) => {
    expect(parse(emptyInput)).toBeUndefined();
  });

  it('is stateless: the same instance resolves aliases against whichever catalog it receives', () => {
    const parser = new CommandInputParser();
    const catalogWithCompoundAlias = new CommandRegistry([createStubCommand({ name: 'about', aliases: ['about me'] })]);
    const catalogWithoutCompoundAlias = new CommandRegistry([createStubCommand({ name: 'about' })]);

    expect(parser.parse('about me', catalogWithCompoundAlias)).toEqual({ commandName: 'about me', arguments: [] });
    expect(parser.parse('about me', catalogWithoutCompoundAlias)).toEqual({ commandName: 'about', arguments: ['me'] });
    expect(parser.parse('about me', catalogWithCompoundAlias)).toEqual({ commandName: 'about me', arguments: [] });
  });
});
