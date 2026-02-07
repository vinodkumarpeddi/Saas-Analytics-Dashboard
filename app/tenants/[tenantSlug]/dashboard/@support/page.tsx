import { Suspense } from 'react';

async function SupportWidget() {
    await new Promise((resolve) => setTimeout(resolve, 3000)); // Simulate slow data payload
    return <div data-testid="widget-loaded-content">Support Tickets Loaded</div>;
}

export default function SupportPage() {
    return (
        <div className="bg-white p-4 shadow rounded h-64 border-t-4 border-green-500" data-testid="support-view-content">
            <h2 className="text-xl font-bold mb-4">Support Status</h2>
            <Suspense fallback={<div data-testid="widget-loading-skeleton" className="animate-pulse bg-gray-200 h-20 w-full rounded"></div>}>
                <SupportWidget />
            </Suspense>
        </div>
    );
}
