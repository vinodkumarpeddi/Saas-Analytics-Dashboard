import { auth } from "@/auth";
import { notFound, redirect } from "next/navigation";
import Link from 'next/link';
import RealTimeFeed from '@/app/ui/real-time-feed';

export default async function DashboardPage({ params }: { params: { tenantSlug: string } }) {
    const session = await auth();
    if (!session?.user) return redirect('/login');
    if (session.user.tenantSlug !== params.tenantSlug) {
        return redirect(`/tenants/${session.user.tenantSlug}/dashboard`);
    }

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-6">Dashboard for {params.tenantSlug}</h1>

            {session.user.role === 'ADMIN' && (
                <div data-testid="admin-only-panel" className="mb-6 p-4 bg-yellow-100 border border-yellow-400 rounded">
                    <h2 className="text-xl font-bold">Admin Panel</h2>
                    <p>This section is only visible to admins.</p>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-white shadow rounded">
                    <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
                    <div className="space-y-2">
                        <Link href={`/tenants/${params.tenantSlug}/profile`} className="block text-blue-500 hover:underline">
                            Manage Profile
                        </Link>
                        <Link href={`/tenants/${params.tenantSlug}/data`} className="block text-blue-500 hover:underline">
                            View Data
                        </Link>
                        <Link href="?modal=true" data-testid="item-detail-link" className="block text-blue-500 hover:underline">
                            View Item 123
                        </Link>
                    </div>
                </div>

                <div className="p-4 bg-white shadow rounded">
                    <h2 className="text-xl font-bold mb-4">Export</h2>
                    <form action="/api/export" method="POST">
                        <button data-testid="export-csv-button" type="submit" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                            Export CSV
                        </button>
                    </form>
                </div>
            </div>

            <div className="mt-8" data-testid="real-time-feed">
                <h2 className="text-xl font-bold mb-4">Real-time Events</h2>
                {/* Client component will hydrate here */}
            </div>

        </div>
    );
}
