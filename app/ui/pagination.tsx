'use client';

import { usePathname, useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';

export default function Pagination({ totalPages }: { totalPages: number }) {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get('page')) || 1;

    const createPageURL = (pageNumber: number | string) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    };

    return (
        <div className="flex w-full justify-center gap-4">
            <Link
                href={createPageURL(currentPage - 1)}
                className={`flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white px-4 hover:bg-gray-100 ${currentPage <= 1 ? 'pointer-events-none opacity-50' : ''}`}
                aria-disabled={currentPage <= 1}
                tabIndex={currentPage <= 1 ? -1 : undefined}
            >
                <button data-testid="prev-page-button">Previous</button>
            </Link>

            <div className="flex items-center">
                Page {currentPage} of {totalPages}
            </div>

            <Link
                href={createPageURL(currentPage + 1)}
                className={`flex h-10 items-center justify-center rounded-md border border-gray-300 bg-white px-4 hover:bg-gray-100 ${currentPage >= totalPages ? 'pointer-events-none opacity-50' : ''}`}
                aria-disabled={currentPage >= totalPages}
                tabIndex={currentPage >= totalPages ? -1 : undefined}
            >
                <button data-testid="next-page-button">Next</button>
            </Link>
        </div>
    );
}
