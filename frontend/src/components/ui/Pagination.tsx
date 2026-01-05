'use client';

import Link from 'next/link';
import { useSearchParams, usePathname } from 'next/navigation';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
    totalPages: number;
}

export const Pagination = ({ totalPages }: PaginationProps) => {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const currentPage = Number(searchParams.get('page')) || 1;

    const createPageURL = (pageNumber: number | string) => {
        const params = new URLSearchParams(searchParams);
        params.set('page', pageNumber.toString());
        return `${pathname}?${params.toString()}`;
    };

    if (totalPages <= 1) return null;

    return (
        <div className="flex justify-center items-center space-x-2 mt-10">
            <Link
                href={createPageURL(currentPage - 1)}
                className={`p-2 rounded-md border text-muted-foreground ${currentPage <= 1
                    ? 'pointer-events-none opacity-50 bg-muted border-input'
                    : 'hover:bg-accent hover:text-accent-foreground border-input'
                    }`}
            >
                <ChevronLeft className="h-5 w-5" />
            </Link>

            <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <Link
                        key={page}
                        href={createPageURL(page)}
                        className={`px-4 py-2 rounded-md border text-sm font-medium transition-colors ${currentPage === page
                            ? 'bg-primary text-primary-foreground border-primary'
                            : 'hover:bg-accent text-foreground hover:text-accent-foreground border-input'
                            }`}
                    >
                        {page}
                    </Link>
                ))}
            </div>

            <Link
                href={createPageURL(currentPage + 1)}
                className={`p-2 rounded-md border text-muted-foreground ${currentPage >= totalPages
                    ? 'pointer-events-none opacity-50 bg-muted border-input'
                    : 'hover:bg-accent hover:text-accent-foreground border-input'
                    }`}
            >
                <ChevronRight className="h-5 w-5" />
            </Link>
        </div>
    );
};
