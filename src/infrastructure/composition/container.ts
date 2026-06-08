import { RegisterUser } from '@application/use-cases/RegisterUser';
import { ListUsers } from '@application/use-cases/ListUsers';
import { GetUser } from '@application/use-cases/GetUser';
import { InMemoryUserRepository } from '../persistence/InMemoryUserRepository';
import { UuidIdGenerator } from '../services/UuidIdGenerator';
import { SystemClock } from '../services/SystemClock';

/**
 * Composition Root.
 * The ONLY place where concrete infrastructure implementations are wired
 * into application use cases. Lives in infrastructure because it is allowed
 * to import both application and infrastructure.
 *
 * The interfaces layer consumes the assembled use cases via this container,
 * keeping controllers/components ignorant of concrete implementations.
 */
export interface UseCases {
  registerUser: RegisterUser;
  listUsers: ListUsers;
  getUser: GetUser;
}

let cached: UseCases | null = null;

export function createContainer(): UseCases {
  const userRepository = new InMemoryUserRepository();
  const idGenerator = new UuidIdGenerator();
  const clock = new SystemClock();

  return {
    registerUser: new RegisterUser(userRepository, idGenerator, clock),
    listUsers: new ListUsers(userRepository),
    getUser: new GetUser(userRepository),
  };
}

/** Singleton accessor so the same in-memory state is shared across the app. */
export function getContainer(): UseCases {
  if (cached === null) {
    cached = createContainer();
  }
  return cached;
}
