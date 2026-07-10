import { useCallback, useEffect, useState } from 'react';
import type { UserDto } from '@application/dtos/UserDto';
import { useUseCases } from './providers/UseCasesContext';
import { useCounter } from './hooks/useCounter';
import { CounterDisplay } from './components/CounterDisplay';
import { RegisterUserForm } from './components/RegisterUserForm';
import { UserList } from './components/UserList';

/**
 * Root UI controller. Orchestrates use cases (via context) and renders views.
 * Contains NO business logic — that lives in the application/domain layers.
 */
export default function App() {
  const { registerUser, listUsers } = useUseCases();
  const { value } = useCounter();
  const [users, setUsers] = useState<UserDto[]>([]);

  const refresh = useCallback(async () => {
    setUsers(await listUsers.execute());
  }, [listUsers]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const handleRegister = useCallback(
    async (input: { name: string; email: string }) => {
      await registerUser.execute(input);
      await refresh();
    },
    [registerUser, refresh],
  );

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">TEST1</h1>
        <p className="mt-1 text-gray-600">
          React + TypeScript + Vite + Tailwind, structured with Clean Architecture.
        </p>
      </header>

      <section className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Counter</h2>
        <CounterDisplay value={value} />
      </section>

      <section className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Register a user</h2>
        <RegisterUserForm onSubmit={handleRegister} />
      </section>

      <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-900">Users</h2>
        <UserList users={users} />
      </section>
    </main>
  );
}
