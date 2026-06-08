import { Clock } from '@application/ports/Clock';

/** Clock implementation backed by the system time. */
export class SystemClock implements Clock {
  now(): Date {
    return new Date();
  }
}
