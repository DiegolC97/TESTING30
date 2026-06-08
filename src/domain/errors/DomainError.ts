/**
 * Base class for all domain-level errors.
 * Domain code throws these; outer layers translate them into
 * transport-specific responses (HTTP codes, etc.).
 */
export class DomainError extends Error {
  constructor(message: string) {
    super(message);
    this.name = new.target.name;
  }
}

export class ValidationError extends DomainError {}

export class EntityNotFoundError extends DomainError {
  constructor(entity: string, id: string) {
    super(`${entity} with id "${id}" was not found.`);
  }
}
