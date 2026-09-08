import { createContext, useContext, type ReactNode } from 'react';
import type { RegisterUser } from '@application/use-cases/RegisterUser';
import type { ListUsers } from '@application/use-cases/ListUsers';
import type { GetUser } from '@application/use-cases/GetUser';
import type { StartCounter } from '@application/use-cases/StartCounter';
import type { IncrementCounter } from '@application/use-cases/IncrementCounter';
import type { DecrementCounter } from '@application/use-cases/DecrementCounter';
import type { ResetCounter } from '@application/use-cases/ResetCounter';

/**
 * Use cases exposed to the UI. The interfaces layer only ever knows about
 * application use case TYPES — never concrete infrastructure. Concrete
 * implementations are injected at the composition root (entry point).
 */
export interface AppUseCases {
  registerUser: RegisterUser;
  listUsers: ListUsers;
  getUser: GetUser;
  startCounter: StartCounter;
  incrementCounter: IncrementCounter;
  decrementCounter: DecrementCounter;
  resetCounter: ResetCounter;
}

const UseCasesContext = createContext<AppUseCases | null>(null);

export function UseCasesProvider({
  useCases,
  children,
}: {
  useCases: AppUseCases;
  children: ReactNode;
}) {
  return <UseCasesContext.Provider value={useCases}>{children}</UseCasesContext.Provider>;
}

// The hook must live next to the context it reads. Exporting it alongside the
// provider component is intentional; fast-refresh falls back to a full reload
// for this file only.
// eslint-disable-next-line react-refresh/only-export-components
export function useUseCases(): AppUseCases {
  const ctx = useContext(UseCasesContext);
  if (ctx === null) {
    throw new Error('useUseCases must be used within a UseCasesProvider.');
  }
  return ctx;
}
