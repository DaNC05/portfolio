import { CommandRegistry } from './command-registry';
import { DuplicateCommandNameError } from './duplicate-command-name-error';
import { createStubCommand } from './testing/stub-terminal-command';

describe('CommandRegistry', () => {
  it('finds a command by its name and by each alias', () => {
    const aboutCommand = createStubCommand({ name: 'about', aliases: ['whoami', 'about me'] });
    const registry = new CommandRegistry([aboutCommand]);

    expect(registry.findByName('about')).toBe(aboutCommand);
    expect(registry.findByName('whoami')).toBe(aboutCommand);
    expect(registry.findByName('about me')).toBe(aboutCommand);
  });

  it('normalizes registered names and looked-up names', () => {
    const aboutCommand = createStubCommand({ name: 'About', aliases: ['  ABOUT   Me '] });
    const registry = new CommandRegistry([aboutCommand]);

    expect(registry.findByName('about')).toBe(aboutCommand);
    expect(registry.findByName('about\tME')).toBe(aboutCommand);
  });

  it('returns undefined for an unknown name', () => {
    const registry = new CommandRegistry([createStubCommand({ name: 'help' })]);

    expect(registry.findByName('unknown')).toBeUndefined();
  });

  it('throws when two commands share a name', () => {
    const createRegistry = (): CommandRegistry =>
      new CommandRegistry([createStubCommand({ name: 'help' }), createStubCommand({ name: 'HELP' })]);

    expect(createRegistry).toThrow(DuplicateCommandNameError);
  });

  it('throws when an alias collides with another command name', () => {
    const createRegistry = (): CommandRegistry =>
      new CommandRegistry([
        createStubCommand({ name: 'about' }),
        createStubCommand({ name: 'contact', aliases: ['about'] }),
      ]);

    expect(createRegistry).toThrow(DuplicateCommandNameError);
  });

  it.each(['', '   ', '\t'])('throws when a command name is empty (%j)', (emptyName) => {
    const createRegistry = (): CommandRegistry => new CommandRegistry([createStubCommand({ name: emptyName })]);

    expect(createRegistry).toThrow(Error);
    expect(createRegistry).toThrow('cannot be empty');
  });

  it('throws when an alias is empty, naming the offending command', () => {
    const createRegistry = (): CommandRegistry =>
      new CommandRegistry([createStubCommand({ name: 'about', aliases: ['about me', '  '] })]);

    expect(createRegistry).toThrow(new Error('Command names and aliases cannot be empty (command: "about").'));
  });

  it('lists each command once regardless of its aliases', () => {
    const helpCommand = createStubCommand({ name: 'help', aliases: ['?', 'commands'] });
    const aboutCommand = createStubCommand({ name: 'about', aliases: ['about me'] });
    const registry = new CommandRegistry([helpCommand, aboutCommand]);

    expect(registry.listCommands()).toEqual([helpCommand, aboutCommand]);
  });
});
