import { IdGenerator } from '@domain/services/IdGenerator';

/**
 * IdGenerator implementation backed by the Web Crypto API.
 * Implements the domain abstraction so the domain never knows the source.
 */
export class UuidIdGenerator implements IdGenerator {
  generate(): string {
    if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
      return crypto.randomUUID();
    }
    // Fallback for environments without crypto.randomUUID.
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = (Math.random() * 16) | 0;
      const v = c === 'x' ? r : (r & 0x3) | 0x8;
      return v.toString(16);
    });
  }
}
