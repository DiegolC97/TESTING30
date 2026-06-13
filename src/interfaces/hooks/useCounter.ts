import { useCallback, useMemo, useState } from 'react';
import type { CounterDto } from '@application/dtos/CounterDto';
import { useUseCases } from '../providers/UseCasesContext';

export interface UseCounterResult {
  /** Current numeric value of the counter. */
  value: number;
  /** Increase by 1 (capped at the maximum bound by the domain). */
  increment: () => void;
  /** Decrease by 1 (floored at the minimum bound by the domain). */
  decrement: () => void;
  /** Return to the starting value. */
  reset: () => void;
}

/**
 * React state adapter for the counter. Holds the current CounterDto in
 * component state and delegates every transition to application use cases —
 * the interfaces layer contains no clamping/bounds logic of its own.
 */
export function useCounter(): UseCounterResult {
  const { startCounter, incrementCounter, decrementCounter, resetCounter } = useUseCases();
  const [counter, setCounter] = useState<CounterDto>(() => startCounter.execute());

  const increment = useCallback(
    () => setCounter((current) => incrementCounter.execute(current)),
    [incrementCounter],
  );
  const decrement = useCallback(
    () => setCounter((current) => decrementCounter.execute(current)),
    [decrementCounter],
  );
  const reset = useCallback(() => setCounter(resetCounter.execute()), [resetCounter]);

  return useMemo(
    () => ({ value: counter.value, increment, decrement, reset }),
    [counter.value, increment, decrement, reset],
  );
}
