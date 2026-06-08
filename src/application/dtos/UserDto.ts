/** Output DTO returned by use cases. Never expose domain entities directly. */
export interface UserDto {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

/** Input DTO for registering a user. */
export interface RegisterUserDto {
  name: string;
  email: string;
}
