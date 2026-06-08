import { User } from '@domain/entities/User';
import { Email } from '@domain/value-objects/Email';
import { UserRepository } from '@domain/repositories/UserRepository';

/**
 * In-memory implementation of the UserRepository port.
 * Suitable for local dev, demos, and tests. Swap for a real DB-backed
 * implementation (e.g. PrismaUserRepository) without touching other layers.
 *
 * Maps storage records <-> domain entities. Contains zero business logic.
 */
export class InMemoryUserRepository implements UserRepository {
  private readonly store = new Map<string, User>();

  async findById(id: string): Promise<User | null> {
    return this.store.get(id) ?? null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    for (const user of this.store.values()) {
      if (user.email.equals(email)) {
        return user;
      }
    }
    return null;
  }

  async findAll(): Promise<User[]> {
    return Array.from(this.store.values());
  }

  async save(user: User): Promise<void> {
    this.store.set(user.id, user);
  }

  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
}
