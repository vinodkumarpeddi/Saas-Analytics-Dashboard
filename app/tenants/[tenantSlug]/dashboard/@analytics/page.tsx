import { Suspense } from 'react';

async function SlowWidget() {
    await new Promise((resolve) => setTimeout(resolve, 2000)); // Simulate slow data payload
    return <div data-testid="widget-loaded-content">Analytics Data Loaded</div>;
}

export default function AnalyticsPage() {
    return (
        <div className="bg-white p-4 shadow rounded h-64 border-t-4 border-blue-500" data-testid="analytics-view-content">
            <h2 className="text-xl font-bold mb-4">Analytics Overview</h2>
            <Suspense fallback={<div data-testid="widget-loading-skeleton" className="animate-pulse bg-gray-200 h-20 w-full rounded"></div>}>
                <SlowWidget />
            </Suspense>
        </div>
    );
}
