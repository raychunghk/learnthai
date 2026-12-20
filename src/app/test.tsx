"use client";

import { api } from '@/trpc/react'; // Import from react.tsx for client-side hooks

export default function Game() {
  const { data: sets, isLoading, error } = api.thai.getAllSets.useQuery();

  if (isLoading) return <div>Loading all sets...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!sets) return <div>No sets data</div>;

  return (
    <div>
      <h1>All Sets</h1>
      {sets.map((set) => (
        <div key={set.id}>
          <h2>{set.label}</h2>
          <ul>
            {set.items.map((item) => (
              <li key={item.id}>
                {item.symbol} - {item.pronunciation}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}