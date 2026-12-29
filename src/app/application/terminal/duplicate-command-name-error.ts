export class DuplicateCommandNameError extends Error {
  constructor(readonly commandName: string) {
    super(`Command name "${commandName}" is already registered.`);
    this.name = 'DuplicateCommandNameError';
  }
}
