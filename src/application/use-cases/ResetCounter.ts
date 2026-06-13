import { Counter } from '@domain/value-objects/Counter';
import type { CounterDto } from '../dtos/CounterDto';
import { CounterMapper } from '../mappers/CounterMapper';

/**
 * Use Case: reset a counter back to its starting value.
 * The target value is a domain invariant — defined by Counter, not here.
 */
export class ResetCounter {
  execute(): CounterDto {
    return CounterMapper.toDto(Counter.start().reset());
  }
}
