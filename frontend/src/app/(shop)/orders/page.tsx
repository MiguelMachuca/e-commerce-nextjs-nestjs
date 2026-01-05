'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import api from '@/lib/api';
import { useAuthStore } from '@/store/useAuthStore';
import { toast } from 'sonner';

interface Order {
    id: string;
    total: number;
    status: string;
    createdAt: string;
    items: {
        id: string;
        quantity: number;
        price: number;
        product: {
            name: string;
        };
    }[];
}

export default function OrdersPage() {
    const { isAuthenticated } = useAuthStore();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (isAuthenticated()) {
            fetchOrders();
        }
    }, [isAuthenticated]);

    const fetchOrders = async () => {
        try {
            const response = await api.get('/orders');
            setOrders(response.data);
        } catch (error) {
            toast.error('Failed to fetch orders');
        } finally {
            setLoading(false);
        }
    };

    if (!isAuthenticated()) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Please log in to view your orders</h1>
                <Link href="/login" className="text-blue-600 hover:underline">
                    Go to Login
                </Link>
            </div>
        );
    }

    if (loading) {
        return <div className="container mx-auto py-20 text-center">Loading orders...</div>;
    }

    if (orders.length === 0) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">No orders found</h1>
                <Link href="/products" className="text-blue-600 hover:underline">
                    Start Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Order History</h1>
            <div className="space-y-6">
                {orders.map((order) => (
                    <div key={order.id} className="border border-border rounded-lg bg-card text-card-foreground shadow-sm overflow-hidden">
                        <div className="bg-muted/30 p-4 border-b border-border flex justify-between items-center">
                            <div>
                                <p className="text-sm text-muted-foreground">Order ID</p>
                                <p className="font-mono text-sm">{order.id}</p>
                            </div>
                            <div className="text-right">
                                <p className="text-sm text-muted-foreground">Date</p>
                                <p className="text-sm">{new Date(order.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="space-y-2 mb-4">
                                {order.items.map((item) => (
                                    <div key={item.id} className="flex justify-between text-sm">
                                        <span>{item.product.name} x {item.quantity}</span>
                                        <span>${Number(item.price).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between items-center pt-4 border-t border-border">
                                <span className="font-medium">Status: <span className="text-green-600 dark:text-green-400">{order.status}</span></span>
                                <span className="font-bold text-lg">Total: ${Number(order.total).toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
