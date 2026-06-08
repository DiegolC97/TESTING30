import { User } from '@domain/entities/User';
import { UserDto } from '../dtos/UserDto';

/** Maps domain entities to DTOs that cross the application boundary. */
export class UserMapper {
  static toDto(user: User): UserDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email.toString(),
      createdAt: user.createdAt.toISOString(),
    };
  }
}
