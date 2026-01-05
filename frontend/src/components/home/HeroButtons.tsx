'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';
import { useEffect, useState } from 'react';

export function HeroButtons() {
    const { isAuthenticated } = useAuthStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <div className="flex justify-center gap-4">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                    Shop Now
                </Button>
                <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                    Join Us
                </Button>
            </div>
        );
    }

    return (
        <div className="flex justify-center gap-4">
            <Link href="/products">
                <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                    Shop Now
                </Button>
            </Link>
            {!isAuthenticated() && (
                <Link href="/register">
                    <Button size="lg" variant="outline" className="text-white border-white hover:bg-white/10">
                        Join Us
                    </Button>
                </Link>
            )}
        </div>
    );
}
