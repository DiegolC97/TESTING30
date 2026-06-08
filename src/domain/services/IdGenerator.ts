/**
 * Domain service abstraction for generating unique identities.
 * Defined as an interface so the domain stays free of implementation details
 * (e.g. uuid libraries). Implemented in infrastructure/.
 */
export interface IdGenerator {
  generate(): string;
}
