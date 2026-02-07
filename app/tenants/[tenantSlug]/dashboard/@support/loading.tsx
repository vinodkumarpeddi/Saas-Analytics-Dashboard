export default function Loading() {
    return (
        <div className="bg-white p-4 shadow rounded h-64 border-t-4 border-gray-200">
            <div className="h-6 w-1/3 bg-gray-200 rounded mb-4 animate-pulse"></div>
            <div data-testid="widget-loading-skeleton" className="animate-pulse bg-gray-200 h-20 w-full rounded"></div>
        </div>
    );
}
