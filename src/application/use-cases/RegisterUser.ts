import { User } from '@domain/entities/User';
import { Email } from '@domain/value-objects/Email';
import { UserRepository } from '@domain/repositories/UserRepository';
import { IdGenerator } from '@domain/services/IdGenerator';
import { UserRegistrationPolicy } from '@domain/services/UserRegistrationPolicy';
import { Clock } from '../ports/Clock';
import { RegisterUserDto, UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';

/**
 * Use Case: register a new user.
 * Orchestrates domain objects; receives all dependencies via constructor (DI).
 * Knows WHAT to do, not HOW persistence/ID/time are implemented.
 */
export class RegisterUser {
  constructor(
    private readonly users: UserRepository,
    private readonly idGenerator: IdGenerator,
    private readonly clock: Clock,
    private readonly policy: UserRegistrationPolicy = new UserRegistrationPolicy(),
  ) {}

  async execute(dto: RegisterUserDto): Promise<UserDto> {
    const email = new Email(dto.email);

    const existing = await this.users.findByEmail(email);
    this.policy.assertCanRegister(existing);

    const user = new User({
      id: this.idGenerator.generate(),
      name: dto.name,
      email,
      createdAt: this.clock.now(),
    });

    await this.users.save(user);

    return UserMapper.toDto(user);
  }
}
