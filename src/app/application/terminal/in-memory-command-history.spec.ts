import { DEFAULT_MAX_HISTORY_ENTRIES, InMemoryCommandHistory } from './in-memory-command-history';

describe('InMemoryCommandHistory', () => {
  const createHistoryWith = (...inputs: string[]): InMemoryCommandHistory => {
    const history = new InMemoryCommandHistory();
    inputs.forEach((input) => history.record(input));
    return history;
  };

  it('returns undefined when navigating an empty history', () => {
    const history = new InMemoryCommandHistory();

    expect(history.previous()).toBeUndefined();
    expect(history.next()).toBeUndefined();
  });

  it('walks back from the newest entry and stays on the oldest one', () => {
    const history = createHistoryWith('help', 'about', 'contact');

    expect(history.previous()).toBe('contact');
    expect(history.previous()).toBe('about');
    expect(history.previous()).toBe('help');
    expect(history.previous()).toBe('help');
  });

  it('walks forward and returns an empty prompt after the newest entry', () => {
    const history = createHistoryWith('help', 'about');
    history.previous();
    history.previous();

    expect(history.next()).toBe('about');
    expect(history.next()).toBe('');
    expect(history.next()).toBeUndefined();
  });

  it('moves the cursor back to the prompt after recording', () => {
    const history = createHistoryWith('help', 'about');
    history.previous();
    history.previous();

    history.record('contact');

    expect(history.next()).toBeUndefined();
    expect(history.previous()).toBe('contact');
  });

  it('moves the cursor back to the end when an older entry is typed again', () => {
    const history = createHistoryWith('help', 'about', 'contact');
    history.previous();
    history.previous();
    history.previous();

    history.record('help');

    expect(history.entries()).toEqual(['help', 'about', 'contact', 'help']);
    expect(history.next()).toBeUndefined();
    expect(history.previous()).toBe('help');
    expect(history.previous()).toBe('contact');
  });

  it('moves the cursor back to the end when the newest entry is typed again while navigating', () => {
    const history = createHistoryWith('help', 'about', 'contact');
    history.previous();
    history.previous();

    history.record('contact');

    expect(history.entries()).toEqual(['help', 'about', 'contact']);
    expect(history.next()).toBeUndefined();
    expect(history.previous()).toBe('contact');
  });

  it('ignores consecutive duplicates but keeps non-consecutive ones', () => {
    const history = createHistoryWith('help', 'help', 'about', 'help');

    expect(history.entries()).toEqual(['help', 'about', 'help']);
  });

  it('trims entries and ignores blank inputs', () => {
    const history = createHistoryWith('  about me  ', '   ');

    expect(history.entries()).toEqual(['about me']);
  });

  it('discards the oldest entries beyond the configured capacity', () => {
    const history = new InMemoryCommandHistory(2);
    ['first', 'second', 'third'].forEach((input) => history.record(input));

    expect(history.entries()).toEqual(['second', 'third']);
  });

  it('uses the default capacity when none is given', () => {
    const history = new InMemoryCommandHistory();
    const overflowingInputs = Array.from({ length: DEFAULT_MAX_HISTORY_ENTRIES + 1 }, (_, index) => `cmd-${index}`);
    overflowingInputs.forEach((input) => history.record(input));

    expect(history.entries()).toHaveLength(DEFAULT_MAX_HISTORY_ENTRIES);
    expect(history.entries()[0]).toBe('cmd-1');
  });

  it.each([0, -1, 1.5])('rejects an invalid capacity of %s', (invalidCapacity) => {
    expect(() => new InMemoryCommandHistory(invalidCapacity)).toThrow(RangeError);
  });

  it('does not expose its internal storage through entries()', () => {
    const history = createHistoryWith('help');
    const snapshot = history.entries() as string[];

    snapshot.push('tampered');

    expect(history.entries()).toEqual(['help']);
  });
});
