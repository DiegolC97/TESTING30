import { UserRepository } from '@domain/repositories/UserRepository';
import { UserDto } from '../dtos/UserDto';
import { UserMapper } from '../mappers/UserMapper';

/** Use Case: list all registered users. */
export class ListUsers {
  constructor(private readonly users: UserRepository) {}

  async execute(): Promise<UserDto[]> {
    const all = await this.users.findAll();
    return all.map(UserMapper.toDto);
  }
}
