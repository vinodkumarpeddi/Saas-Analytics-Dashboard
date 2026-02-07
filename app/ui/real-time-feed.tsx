'use client';

import { useEffect, useState } from 'react';

type EventData = {
    message: string;
    timestamp: string;
    value?: number;
};

export default function RealTimeFeed() {
    const [events, setEvents] = useState<EventData[]>([]);

    useEffect(() => {
        const eventSource = new EventSource('/api/events');

        eventSource.onmessage = (event) => {
            try {
                const parsedData = JSON.parse(event.data);
                setEvents((prev) => [...prev, parsedData]);
            } catch (error) {
                console.error('Failed to parse SSE event:', error);
            }
        };

        eventSource.onerror = (error) => {
            console.error('SSE error:', error);
            eventSource.close();
        };

        return () => {
            eventSource.close();
        };
    }, []);

    return (
        <div className="bg-white p-4 shadow rounded h-64 overflow-y-auto border border-gray-200">
            {events.length === 0 ? (
                <p className="text-gray-500">Waiting for updates...</p>
            ) : (
                <ul className="space-y-2">
                    {events.map((event, index) => (
                        <li key={index} className="text-sm border-b pb-1">
                            <span className="font-bold">{event.timestamp.split('T')[1].split('.')[0]}</span>: {event.message} {event.value !== undefined && `(Value: ${event.value})`}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
