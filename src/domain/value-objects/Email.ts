import { ValidationError } from '../errors/DomainError';

/**
 * Value Object representing an email address.
 * Immutable and compared by value. Validates its own invariants.
 */
export class Email {
  private readonly value: string;

  // Intentionally simple, readable validation — domain rules, not infra.
  private static readonly PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  constructor(value: string) {
    const normalized = value.trim().toLowerCase();
    if (!Email.PATTERN.test(normalized)) {
      throw new ValidationError(`Invalid email address: "${value}".`);
    }
    this.value = normalized;
    Object.freeze(this);
  }

  toString(): string {
    return this.value;
  }

  equals(other: Email): boolean {
    return other instanceof Email && other.value === this.value;
  }
}
