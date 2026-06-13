import { RegisterUser } from '@application/use-cases/RegisterUser';
import { ListUsers } from '@application/use-cases/ListUsers';
import { GetUser } from '@application/use-cases/GetUser';
import { StartCounter } from '@application/use-cases/StartCounter';
import { IncrementCounter } from '@application/use-cases/IncrementCounter';
import { DecrementCounter } from '@application/use-cases/DecrementCounter';
import { ResetCounter } from '@application/use-cases/ResetCounter';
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
  startCounter: StartCounter;
  incrementCounter: IncrementCounter;
  decrementCounter: DecrementCounter;
  resetCounter: ResetCounter;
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
    startCounter: new StartCounter(),
    incrementCounter: new IncrementCounter(),
    decrementCounter: new DecrementCounter(),
    resetCounter: new ResetCounter(),
  };
}

/** Singleton accessor so the same in-memory state is shared across the app. */
export function getContainer(): UseCases {
  if (cached === null) {
    cached = createContainer();
  }
  return cached;
}
