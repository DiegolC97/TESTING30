import type { CounterDto } from '../dtos/CounterDto';
import { CounterMapper } from '../mappers/CounterMapper';

/**
 * Use Case: increment a counter by one step.
 * Clamping to the maximum bound is enforced by the Counter domain VO.
 */
export class IncrementCounter {
  execute(current: CounterDto): CounterDto {
    return CounterMapper.toDto(CounterMapper.fromDto(current).increment());
  }
}
