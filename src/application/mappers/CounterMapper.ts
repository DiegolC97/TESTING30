import { Counter } from '@domain/value-objects/Counter';
import type { CounterDto } from '../dtos/CounterDto';

/** Maps the Counter domain value object to/from its DTO representation. */
export const CounterMapper = {
  toDto(counter: Counter): CounterDto {
    return { value: counter.valueOf() };
  },

  fromDto(dto: CounterDto): Counter {
    return Counter.of(dto.value);
  },
};
