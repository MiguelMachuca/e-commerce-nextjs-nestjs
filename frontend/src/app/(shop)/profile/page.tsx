"use client";

import { useEffect, useState } from "react";
import { useAuthStore } from "@/store/useAuthStore";
import api from "@/lib/api";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";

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

export default function ProfilePage() {
    const { user, isAuthenticated, logout } = useAuthStore();
    const router = useRouter();
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        if (!isAuthenticated()) {
            router.push("/login");
            return;
        }

        const fetchOrders = async () => {
            try {
                const response = await api.get("/orders");
                setOrders(response.data);
            } catch (error) {
                console.error("Failed to fetch orders:", error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchOrders();
    }, [isAuthenticated, router]);

    if (!user) {
        return null; // Or loading spinner
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Profile Sidebar */}
                <div className="md:col-span-1">
                    <div className="bg-card text-card-foreground p-6 rounded-lg shadow-sm border border-border">
                        <h2 className="text-xl font-bold mb-4">My Profile</h2>
                        <form onSubmit={async (e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            const name = formData.get('name') as string;
                            const password = formData.get('password') as string;

                            try {
                                const res = await api.patch('/users/profile', {
                                    name,
                                    password: password || undefined
                                });
                                alert('Profile updated successfully');
                                window.location.reload();
                            } catch (err) {
                                console.error(err);
                                alert('Failed to update profile');
                            }
                        }} className="space-y-4">
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Name</label>
                                <input
                                    name="name"
                                    defaultValue={user.name || ''}
                                    className="w-full mt-1 p-2 border border-input bg-background rounded-md text-foreground"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Email</label>
                                <p className="text-foreground py-2">{user.email}</p>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">New Password (Optional)</label>
                                <input
                                    name="password"
                                    type="password"
                                    placeholder="Leave blank to keep current"
                                    className="w-full mt-1 p-2 border border-input bg-background rounded-md text-foreground"
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-muted-foreground">Role</label>
                                <p className="text-foreground capitalize py-2">{user.role.toLowerCase()}</p>
                            </div>

                            <div className="pt-4 flex gap-2">
                                <Button type="submit" className="flex-1">
                                    Save Changes
                                </Button>
                                <Button
                                    type="button"
                                    variant="destructive"
                                    className="flex-1"
                                    onClick={() => {
                                        logout();
                                        router.push("/");
                                    }}
                                >
                                    Logout
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Orders List */}
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-6">Order History</h2>
                    {isLoading ? (
                        <div className="text-center py-10">Loading orders...</div>
                    ) : orders.length === 0 ? (
                        <div className="bg-card text-card-foreground p-8 rounded-lg shadow-sm border border-border text-center">
                            <p className="text-muted-foreground mb-4">You haven't placed any orders yet.</p>
                            <Link href="/products">
                                <Button>Start Shopping</Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-4">
                            {orders.map((order) => (
                                <div key={order.id} className="bg-card text-card-foreground p-6 rounded-lg shadow-sm border border-border">
                                    <div className="flex flex-col md:flex-row justify-between mb-4 border-b border-border pb-4">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Order ID</p>
                                            <p className="font-mono text-xs md:text-sm">{order.id}</p>
                                        </div>
                                        <div className="mt-2 md:mt-0">
                                            <p className="text-sm text-muted-foreground">Date</p>
                                            <p className="font-medium">
                                                {new Date(order.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>
                                        <div className="mt-2 md:mt-0">
                                            <p className="text-sm text-muted-foreground">Status</p>
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${order.status === 'COMPLETED' ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300' :
                                                order.status === 'PENDING' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300' :
                                                    'bg-muted text-muted-foreground'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="mt-2 md:mt-0">
                                            <p className="text-sm text-muted-foreground">Total</p>
                                            <p className="font-bold text-lg">${Number(order.total).toFixed(2)}</p>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className="font-medium mb-2 text-sm">Items</h4>
                                        <ul className="space-y-2">
                                            {order.items.map((item) => (
                                                <li key={item.id} className="flex justify-between text-sm">
                                                    <span>
                                                        {item.quantity}x {item.product.name}
                                                    </span>
                                                    <span className="text-muted-foreground">
                                                        ${Number(item.price).toFixed(2)}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
