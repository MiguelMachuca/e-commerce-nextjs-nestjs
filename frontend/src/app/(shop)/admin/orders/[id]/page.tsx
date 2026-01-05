'use client';

import { useEffect, useState, use } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface OrderItem {
    id: string;
    quantity: number;
    price: number;
    product: {
        name: string;
        image: string | null;
    };
}

interface Order {
    id: string;
    total: number;
    status: string;
    createdAt: string;
    user: {
        name: string;
        email: string;
    };
    items: OrderItem[];
}

export default function AdminOrderDetailsPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { token } = useAuthStore();
    const router = useRouter();
    const [order, setOrder] = useState<Order | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isUpdating, setIsUpdating] = useState(false);

    useEffect(() => {
        fetchOrder();
    }, [id]);

    const fetchOrder = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            if (!res.ok) throw new Error('Failed to fetch order');
            const data = await res.json();
            setOrder(data);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load order details');
            router.push('/admin/orders');
        } finally {
            setIsLoading(false);
        }
    };

    const handleStatusUpdate = async (newStatus: string) => {
        setIsUpdating(true);
        try {
            // Note: This assumes a PATCH endpoint exists. If not, we might need to create it.
            // Based on standard REST practices.
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders/${id}/status`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ status: newStatus }),
            });

            if (!res.ok) throw new Error('Failed to update status');

            setOrder(prev => prev ? { ...prev, status: newStatus } : null);
            toast.success(`Order status updated to ${newStatus}`);
        } catch (err) {
            console.error(err);
            toast.error('Failed to update status');
        } finally {
            setIsUpdating(false);
        }
    };

    if (isLoading) return <div className="p-10 text-center">Loading order details...</div>;
    if (!order) return null;

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Order Details</h1>
                <Link href="/admin/orders" className="text-slate-500 hover:text-slate-900">
                    ← Back to Orders
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Main Info */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow border">
                        <h2 className="text-xl font-semibold mb-4">Items</h2>
                        <div className="space-y-4">
                            {order.items.map((item) => (
                                <div key={item.id} className="flex justify-between items-center border-b pb-4 last:border-0 last:pb-0">
                                    <div className="flex items-center gap-4">
                                        <div className="h-16 w-16 bg-slate-100 rounded overflow-hidden flex items-center justify-center text-xs text-slate-400">
                                            {item.product.image ? (
                                                <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover" />
                                            ) : (
                                                "No Img"
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-medium">{item.product.name}</p>
                                            <p className="text-sm text-slate-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <p className="font-medium">${Number(item.price).toFixed(2)}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-6 pt-4 border-t flex justify-between items-center">
                            <span className="font-bold text-lg">Total</span>
                            <span className="font-bold text-xl">${Number(order.total).toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Customer Info */}
                    <div className="bg-white p-6 rounded-lg shadow border">
                        <h2 className="text-lg font-semibold mb-4">Customer</h2>
                        <div className="space-y-2">
                            <p className="font-medium">{order.user.name}</p>
                            <p className="text-slate-500 text-sm">{order.user.email}</p>
                            <p className="text-slate-500 text-xs font-mono mt-2">ID: {order.user.name}</p> {/* Using name as ID placeholder if ID not in user object */}
                        </div>
                    </div>

                    {/* Status Management */}
                    <div className="bg-white p-6 rounded-lg shadow border">
                        <h2 className="text-lg font-semibold mb-4">Status</h2>
                        <div className="space-y-4">
                            <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${order.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                                    order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800' :
                                        'bg-gray-100 text-gray-800'
                                }`}>
                                {order.status}
                            </div>

                            <div className="pt-4 border-t">
                                <label className="block text-sm font-medium text-slate-700 mb-2">Update Status</label>
                                <div className="grid grid-cols-2 gap-2">
                                    <button
                                        onClick={() => handleStatusUpdate('PENDING')}
                                        disabled={isUpdating || order.status === 'PENDING'}
                                        className="px-3 py-2 text-xs font-medium bg-yellow-50 text-yellow-700 rounded hover:bg-yellow-100 disabled:opacity-50"
                                    >
                                        Pending
                                    </button>
                                    <button
                                        onClick={() => handleStatusUpdate('COMPLETED')}
                                        disabled={isUpdating || order.status === 'COMPLETED'}
                                        className="px-3 py-2 text-xs font-medium bg-green-50 text-green-700 rounded hover:bg-green-100 disabled:opacity-50"
                                    >
                                        Completed
                                    </button>
                                    <button
                                        onClick={() => handleStatusUpdate('CANCELLED')}
                                        disabled={isUpdating || order.status === 'CANCELLED'}
                                        className="px-3 py-2 text-xs font-medium bg-red-50 text-red-700 rounded hover:bg-red-100 disabled:opacity-50"
                                    >
                                        Cancelled
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
