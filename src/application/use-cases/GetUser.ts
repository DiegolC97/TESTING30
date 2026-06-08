import { UserRepository } from '@domain/repositories/UserRepository';
import { EntityNotFoundError } from '@domain/errors/DomainError';
import { UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';

/** Use Case: fetch a single user by id. */
export class GetUser {
  constructor(private readonly users: UserRepository) {}

  async execute(id: string): Promise<UserDto> {
    const user = await this.users.findById(id);
    if (user === null) {
      throw new EntityNotFoundError('User', id);
    }
    return UserMapper.toDto(user);
  }
}
