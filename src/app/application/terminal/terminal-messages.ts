/** User-facing terminal messages, centralized to keep wording consistent. */
export const TerminalMessages = {
  commandNotFound: (commandName: string): string =>
    `command not found: ${commandName}. Type 'help' to list the available commands.`,
  commandFailed: (commandName: string): string =>
    `${commandName}: something went wrong while running this command. Please try again.`,
} as const;
