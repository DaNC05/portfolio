/**
 * Semantic meaning of an output line. The presentation layer maps each tone
 * to a design token; the domain never knows about colors.
 */
export type TerminalOutputTone = 'default' | 'muted' | 'success' | 'error' | 'highlight';

export interface TerminalTextLine {
  readonly kind: 'text';
  readonly text: string;
  readonly tone: TerminalOutputTone;
}

/** A clickable line that runs `command` when activated. */
export interface TerminalCommandLinkLine {
  readonly kind: 'command-link';
  readonly label: string;
  readonly command: string;
}

export type TerminalOutputLine = TerminalTextLine | TerminalCommandLinkLine;

export type CommandResultStatus = 'success' | 'error';

export interface CommandResult {
  readonly status: CommandResultStatus;
  readonly lines: readonly TerminalOutputLine[];
}

export const EMPTY_COMMAND_RESULT: CommandResult = { status: 'success', lines: [] };

export function createSuccessResult(lines: readonly TerminalOutputLine[]): CommandResult {
  return { status: 'success', lines };
}

export function createErrorResult(message: string): CommandResult {
  return { status: 'error', lines: [{ kind: 'text', text: message, tone: 'error' }] };
}
