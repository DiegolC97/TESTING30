import { createContext, useContext, type ReactNode } from 'react';
import type { RegisterUser } from '@application/use-cases/RegisterUser';
import type { ListUsers } from '@application/use-cases/ListUsers';
import type { GetUser } from '@application/use-cases/GetUser';

/**
 * Use cases exposed to the UI. The interfaces layer only ever knows about
 * application use case TYPES — never concrete infrastructure. Concrete
 * implementations are injected at the composition root (entry point).
 */
export interface AppUseCases {
  registerUser: RegisterUser;
  listUsers: ListUsers;
  getUser: GetUser;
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

export function useUseCases(): AppUseCases {
  const ctx = useContext(UseCasesContext);
  if (ctx === null) {
    throw new Error('useUseCases must be used within a UseCasesProvider.');
  }
  return ctx;
}
