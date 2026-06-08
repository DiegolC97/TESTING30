import { User } from '../entities/User';
import { ValidationError } from '../errors/DomainError';

/**
 * Domain Service: encapsulates a business rule that does not naturally
 * belong to a single entity — here, whether a new registration is allowed
 * given the existing users.
 */
export class UserRegistrationPolicy {
  /**
   * A user may register only if no existing user already owns the email.
   * Throws a domain error when the rule is violated.
   */
  assertCanRegister(existing: User | null): void {
    if (existing !== null) {
      throw new ValidationError('A user with this email already exists.');
    }
  }
}
