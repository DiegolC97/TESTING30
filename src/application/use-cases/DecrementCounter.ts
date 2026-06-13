import type { CounterDto } from '../dtos/CounterDto';
import { CounterMapper } from '../mappers/CounterMapper';

/**
 * Use Case: decrement a counter by one step.
 * Clamping to the minimum bound is enforced by the Counter domain VO.
 */
export class DecrementCounter {
  execute(current: CounterDto): CounterDto {
    return CounterMapper.toDto(CounterMapper.fromDto(current).decrement());
  }
}
