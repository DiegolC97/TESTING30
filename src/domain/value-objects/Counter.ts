import { ValidationError } from '../errors/DomainError';

/**
 * Value Object representing a bounded, integer counter.
 * Immutable and compared by value. Every transition returns a new instance
 * and clamps the result to the inclusive range [MIN, MAX].
 *
 * The bounds and step rules are business invariants — they live here in the
 * domain, never in the UI or a hook.
 */
export class Counter {
  static readonly MIN = -1000;
  static readonly MAX = 1000;
  static readonly INITIAL = 0;
  private static readonly STEP = 1;

  private readonly value: number;

  private constructor(value: number) {
    if (!Number.isInteger(value)) {
      throw new ValidationError(`Counter value must be an integer, received: ${value}.`);
    }
    this.value = Counter.clamp(value);
    Object.freeze(this);
  }

  /** Creates a counter at the canonical starting value (0). */
  static start(): Counter {
    return new Counter(Counter.INITIAL);
  }

  /** Creates a counter at a specific value, clamped into range. */
  static of(value: number): Counter {
    return new Counter(value);
  }

  /** Returns a new counter increased by one, never exceeding MAX. */
  increment(): Counter {
    return new Counter(this.value + Counter.STEP);
  }

  /** Returns a new counter decreased by one, never going below MIN. */
  decrement(): Counter {
    return new Counter(this.value - Counter.STEP);
  }

  /** Returns a new counter reset to the starting value. */
  reset(): Counter {
    return Counter.start();
  }

  valueOf(): number {
    return this.value;
  }

  equals(other: Counter): boolean {
    return other instanceof Counter && other.value === this.value;
  }

  private static clamp(value: number): number {
    return Math.min(Counter.MAX, Math.max(Counter.MIN, value));
  }
}
