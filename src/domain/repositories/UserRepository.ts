import { User } from '../entities/User';
import { Email } from '../value-objects/Email';

/**
 * Repository interface (port). Describes WHAT persistence operations exist,
 * never HOW they are implemented. Implementations live in infrastructure/.
 */
export interface UserRepository {
  findById(id: string): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  findAll(): Promise<User[]>;
  save(user: User): Promise<void>;
  delete(id: string): Promise<void>;
}
