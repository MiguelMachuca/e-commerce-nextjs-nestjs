'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Suspense } from 'react';

function OrderSuccessContent() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('orderId');

    return (
        <div className="container mx-auto py-20 px-4 text-center">
            <div className="flex justify-center mb-6">
                <CheckCircle className="h-20 w-20 text-green-500" />
            </div>
            <h1 className="text-4xl font-bold mb-4 text-slate-900">Thank You for Your Order!</h1>
            <p className="text-xl text-slate-600 mb-8">
                Your order has been placed successfully.
            </p>

            {orderId && (
                <div className="bg-slate-50 p-6 rounded-lg border inline-block mb-8">
                    <p className="text-sm text-slate-500 mb-1">Order ID</p>
                    <p className="font-mono font-medium text-lg">{orderId}</p>
                </div>
            )}

            <div className="flex justify-center gap-4">
                <Link href="/orders">
                    <Button variant="outline">View My Orders</Button>
                </Link>
                <Link href="/products">
                    <Button>Continue Shopping</Button>
                </Link>
            </div>
        </div>
    );
}

export default function OrderSuccessPage() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <OrderSuccessContent />
        </Suspense>
    );
}
