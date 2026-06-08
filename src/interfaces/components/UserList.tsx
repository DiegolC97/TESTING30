import type { UserDto } from '@application/dtos/UserDto';

/** Thin presentational component. No business logic. */
export function UserList({ users }: { users: UserDto[] }) {
  if (users.length === 0) {
    return <p className="text-sm text-gray-500">No users yet. Register one above.</p>;
  }

  return (
    <ul className="divide-y divide-gray-200 rounded-lg border border-gray-200">
      {users.map((user) => (
        <li key={user.id} className="flex items-center justify-between px-4 py-3">
          <div>
            <p className="font-medium text-gray-900">{user.name}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          <span className="text-xs text-gray-400">
            {new Date(user.createdAt).toLocaleString()}
          </span>
        </li>
      ))}
    </ul>
  );
}
