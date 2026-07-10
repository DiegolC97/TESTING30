/** Thin presentational component. Renders the counter value large and centered. */
export function CounterDisplay({ value }: { value: number }) {
  return (
    <div className="flex min-h-[40vh] w-full items-center justify-center">
      <span className="text-8xl font-bold tabular-nums tracking-tight text-gray-900 sm:text-9xl">
        {value}
      </span>
    </div>
  );
}
