import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
    const encoder = new TextEncoder();

    const customReadable = new ReadableStream({
        async start(controller) {
            // Send initial connection message
            controller.enqueue(encoder.encode(`data: ${JSON.stringify({ message: 'Connected to SSE', timestamp: new Date().toISOString() })}\n\n`));

            const intervalId = setInterval(() => {
                const data = JSON.stringify({
                    message: 'New Update',
                    timestamp: new Date().toISOString(),
                    value: Math.floor(Math.random() * 100),
                });
                controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            }, 3000); // Send updates every 3 seconds

            request.signal.addEventListener('abort', () => {
                clearInterval(intervalId);
                controller.close();
            });
        },
    });

    return new NextResponse(customReadable, {
        headers: {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive',
        },
    });
}
