'use client';

import { api } from '../../trpc/react';

export default function Game() {
    const { data: set, isLoading, error } = api.thai.getSet.useQuery(1);

    if (isLoading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    if (!set) return <div>No data</div>;

    return (
        <div>
            <h1>{set.label}</h1>
            <ul>
                {set.items.map((item) => (
                    <li key={item.id}>
                        {item.symbol} - {item.pronunciation}
                    </li>
                ))}
            </ul>
        </div>
    );
}