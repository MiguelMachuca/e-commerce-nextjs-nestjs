'use client';

import { useEffect, useState } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';
import Link from 'next/link';
import { Eye } from 'lucide-react';

interface Order {
    id: string;
    total: number;
    status: string;
    createdAt: string;
    user: {
        name: string;
        email: string;
    };
    _count: {
        items: number;
    };
}

export default function AdminOrdersPage() {
    const { token } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/orders`, {
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });
            if (!res.ok) throw new Error('Failed to fetch orders');
            const data = await res.json();
            setOrders(Array.isArray(data) ? data : data.data || []);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load orders');
        } finally {
            setIsLoading(false);
        }
    };

    if (isLoading) return <div className="p-10 text-center">Loading orders...</div>;

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Order Management</h1>

            <div className="bg-card text-card-foreground rounded-lg shadow overflow-hidden border border-border">
                <table className="w-full text-left">
                    <thead className="bg-muted border-b border-border">
                        <tr>
                            <th className="p-4 font-medium text-muted-foreground">Order ID</th>
                            <th className="p-4 font-medium text-muted-foreground">Customer</th>
                            <th className="p-4 font-medium text-muted-foreground">Date</th>
                            <th className="p-4 font-medium text-muted-foreground">Status</th>
                            <th className="p-4 font-medium text-muted-foreground">Total</th>
                            <th className="p-4 font-medium text-muted-foreground">Items</th>
                            <th className="p-4 font-medium text-muted-foreground text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {orders.map((order) => (
                            <tr key={order.id} className="hover:bg-muted/50">
                                <td className="p-4 font-mono text-xs">{order.id}</td>
                                <td className="p-4">
                                    <div className="text-sm font-medium">{order.user.name || 'N/A'}</div>
                                    <div className="text-xs text-muted-foreground">{order.user.email}</div>
                                </td>
                                <td className="p-4 text-sm">
                                    {new Date(order.createdAt).toLocaleDateString()}
                                </td>
                                <td className="p-4">
                                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'COMPLETED' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
                                        order.status === 'PENDING' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300' :
                                            'bg-muted text-muted-foreground'
                                        }`}>
                                        {order.status}
                                    </span>
                                </td>
                                <td className="p-4 font-medium">${Number(order.total).toFixed(2)}</td>
                                <td className="p-4 text-sm">{order._count?.items || 0}</td>
                                <td className="p-4 text-right">
                                    <Link
                                        href={`/admin/orders/${order.id}`}
                                        className="inline-flex items-center justify-center p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded transition-colors"
                                        title="View Details"
                                    >
                                        <Eye className="h-4 w-4" />
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {orders.length === 0 && (
                            <tr>
                                <td colSpan={7} className="p-8 text-center text-muted-foreground">
                                    No orders found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
