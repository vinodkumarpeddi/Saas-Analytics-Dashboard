import { auth } from '@/auth';
import { prisma } from '@/app/lib/prisma';
import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
    const session = await auth();
    if (!session?.user?.email) {
        return new NextResponse('Unauthorized', { status: 401 });
    }

    // Fetch some sample data for export (e.g., analytics data for the user's tenant)
    // In a real app, this might be a complex query.
    // For this assignment, we'll fetch the analytics data we seeded.

    const data = await prisma.analyticsData.findMany({
        where: { tenantId: { equals: await getTenantId(session.user.email) } },
    });

    // Helper to get tenant ID since session has slug but data needs ID
    async function getTenantId(email: string) {
        const user = await prisma.user.findUnique({ where: { email }, select: { tenantId: true } });
        return user?.tenantId;
    }

    const csvHeader = 'id,value,category,createdAt\n';
    const csvRows = data.map(row =>
        `${row.id},${row.value},"${row.category}",${row.createdAt.toISOString()}`
    ).join('\n');

    const csvContent = csvHeader + csvRows;

    return new NextResponse(csvContent, {
        status: 200,
        headers: {
            'Content-Type': 'text/csv',
            'Content-Disposition': 'attachment; filename="export.csv"',
        },
    });
}
