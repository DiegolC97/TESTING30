import { Email } from '../value-objects/Email';
import { ValidationError } from '../errors/DomainError';

export interface UserProps {
  id: string;
  name: string;
  email: Email;
  createdAt: Date;
}

/**
 * User entity. Has identity (id) and protects its own invariants.
 * Contains business rules — never persistence or transport concerns.
 */
export class User {
  private readonly _id: string;
  private _name: string;
  private readonly _email: Email;
  private readonly _createdAt: Date;

  constructor(props: UserProps) {
    if (!props.id.trim()) {
      throw new ValidationError('User id must not be empty.');
    }
    User.assertValidName(props.name);

    this._id = props.id;
    this._name = props.name.trim();
    this._email = props.email;
    this._createdAt = props.createdAt;
  }

  private static assertValidName(name: string): void {
    if (name.trim().length < 2) {
      throw new ValidationError('User name must be at least 2 characters long.');
    }
  }

  get id(): string {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  /** Business operation: renaming enforces the same invariant as creation. */
  rename(newName: string): void {
    User.assertValidName(newName);
    this._name = newName.trim();
  }
}
