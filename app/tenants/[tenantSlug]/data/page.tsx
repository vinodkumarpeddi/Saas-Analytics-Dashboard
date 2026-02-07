import { auth } from "@/auth";
import { prisma } from '@/app/lib/prisma';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import Search from '@/app/ui/search';
import Pagination from '@/app/ui/pagination';

export default async function DataPage({
    params,
    searchParams,
}: {
    params: { tenantSlug: string };
    searchParams?: {
        q?: string;
        page?: string;
    };
}) {
    const session = await auth();
    if (!session?.user || session.user.tenantSlug !== params.tenantSlug) {
        return redirect('/login');
    }

    const query = searchParams?.q || '';
    const currentPage = Number(searchParams?.page) || 1;
    const itemsPerPage = 5;

    const tenant = await prisma.tenant.findUnique({
        where: { slug: params.tenantSlug },
    });

    if (!tenant) return <div>Tenant Not Found</div>;

    const data = await prisma.analyticsData.findMany({
        where: {
            tenantId: tenant.id,
            category: {
                contains: query,
                mode: 'insensitive',
            },
        },
        take: itemsPerPage,
        skip: (currentPage - 1) * itemsPerPage,
        orderBy: { createdAt: 'desc' },
    });

    const totalItems = await prisma.analyticsData.count({
        where: {
            tenantId: tenant.id,
            category: {
                contains: query,
                mode: 'insensitive',
            },
        },
    });

    const totalPages = Math.ceil(totalItems / itemsPerPage);

    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Tenant Data</h1>

            <div className="mb-4">
                <Search placeHolder="Search categories..." />
            </div>

            <div className="bg-white shadow rounded overflow-hidden">
                <table className="min-w-full leading-normal">
                    <thead>
                        <tr>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Category
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Value
                            </th>
                            <th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                                Created At
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((item) => (
                            <tr key={item.id} data-testid="list-item">
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {item.category}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {item.value}
                                </td>
                                <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
                                    {item.createdAt.toLocaleDateString()}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-4 flex justify-between">
                <Pagination totalPages={totalPages} />
            </div>
        </div>
    );
}
