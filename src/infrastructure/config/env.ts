/**
 * Centralized environment access. Per the architecture contract, environment
 * variables are read ONLY in the infrastructure layer.
 */
export interface AppConfig {
  apiBaseUrl: string;
}

export function loadConfig(): AppConfig {
  return {
    apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000',
  };
}
