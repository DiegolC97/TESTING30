import { Counter } from '@domain/value-objects/Counter';
import type { CounterDto } from '../dtos/CounterDto';
import { CounterMapper } from '../mappers/CounterMapper';

/**
 * Use Case: produce a counter at its canonical starting value.
 * The starting value is a domain invariant — defined by Counter, not here.
 */
export class StartCounter {
  execute(): CounterDto {
    return CounterMapper.toDto(Counter.start());
  }
}
