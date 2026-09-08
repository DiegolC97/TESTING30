import { useCallback, useEffect, useState } from 'react';
import type { UserDto } from '@application/dtos/UserDto';
import { useUseCases } from '../providers/UseCasesContext';
import { ROUTE_HASH } from '../hooks/useHashRoute';
import { RegisterUserForm } from './RegisterUserForm';
import { UserList } from './UserList';

/**
 * Registration screen. Orchestrates the register/list use cases (via context)
 * and renders the form and the user list. Contains NO business logic.
 */
export function RegisterPage() {
  const { registerUser, listUsers } = useUseCases();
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
    <div className="min-h-screen bg-white text-gray-900">
      <main className="mx-auto max-w-xl px-4 py-10">
        <a
          href={ROUTE_HASH.landing}
          className="text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          ← Back to home
        </a>
        <header className="mb-8 mt-4">
          <h1 className="text-3xl font-bold text-gray-900">Create your account</h1>
          <p className="mt-1 text-gray-600">Register a user to get started with TEST1.</p>
        </header>

        <section className="mb-8 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Register a user</h2>
          <RegisterUserForm onSubmit={handleRegister} />
        </section>

        <section className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-semibold text-gray-900">Users</h2>
          <UserList users={users} />
        </section>
      </main>
    </div>
  );
}
