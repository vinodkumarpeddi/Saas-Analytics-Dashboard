import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function DashboardLayout({
    children,
    analytics,
    support,
}: {
    children: React.ReactNode;
    analytics: React.ReactNode;
    support: React.ReactNode;
}) {
    const session = await auth();
    if (!session) redirect('/login');

    return (
        <div className="min-h-screen bg-gray-100">
            <nav className="bg-white shadow p-4 mb-6">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="text-xl font-bold">SaaS App</div>
                    <div>
                        Logged in as {session.user?.email} ({session.user?.role})
                    </div>
                </div>
            </nav>
            <main className="container mx-auto">
                {children}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 mt-6">
                    {analytics}
                    {support}
                </div>
                {/* Modal slot would go here if implemented as parallel route, 
            but requirement says intercepting route for details. 
            We will handle intercepting routes separately in specific folder structure. 
        */}
            </main>
        </div>
    );
}
