/**
 * Port for obtaining the current time. Keeps use cases deterministic and
 * testable. Implemented in infrastructure/.
 */
export interface Clock {
  now(): Date;
}
