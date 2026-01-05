'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { Trash2, Minus, Plus } from 'lucide-react';

export default function CartPage() {
    const { items, fetchCart, removeFromCart, updateQuantity, isLoading } = useCartStore();
    const { isAuthenticated } = useAuthStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isAuthenticated()) {
            fetchCart();
        }
    }, [isAuthenticated, fetchCart]);

    if (!mounted) return null;

    const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

    if (!isAuthenticated()) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Please log in to view your cart</h1>
                <Link href="/login" className="text-blue-600 hover:underline">
                    Go to Login
                </Link>
            </div>
        );
    }

    if (isLoading && items.length === 0) {
        return <div className="container mx-auto py-20 text-center">Loading cart...</div>;
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
                <Link href="/products" className="text-blue-600 hover:underline">
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                        <div key={item.id} className="flex items-center gap-4 border border-border p-4 rounded-lg bg-card text-card-foreground shadow-sm">
                            <div className="h-24 w-24 bg-muted rounded-md flex items-center justify-center text-muted-foreground overflow-hidden relative">
                                {item.product.image ? (
                                    <img
                                        src={item.product.image}
                                        alt={item.product.name}
                                        className="w-full h-full object-cover"
                                    />
                                ) : (
                                    <span>No Image</span>
                                )}
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-lg">{item.product.name}</h3>
                                <p className="text-muted-foreground">${Number(item.product.price).toFixed(2)}</p>
                                <div className="flex items-center gap-4 mt-2">
                                    <div className="flex items-center border border-border rounded-md">
                                        <button
                                            className="p-1 hover:bg-accent hover:text-accent-foreground"
                                            onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                            disabled={item.quantity <= 1}
                                        >
                                            <Minus className="h-4 w-4" />
                                        </button>
                                        <span className="px-2 text-sm">{item.quantity}</span>
                                        <button
                                            className="p-1 hover:bg-accent hover:text-accent-foreground"
                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                        >
                                            <Plus className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                                aria-label="Remove item"
                            >
                                <Trash2 className="h-5 w-5" />
                            </button>
                        </div>
                    ))}
                </div>
                <div className="lg:col-span-1">
                    <div className="border border-border p-6 rounded-lg bg-card text-card-foreground shadow-sm sticky top-20">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="flex justify-between mb-2">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between mb-4">
                            <span>Shipping</span>
                            <span>Free</span>
                        </div>
                        <div className="border-t border-border pt-4 flex justify-between font-bold text-lg mb-6">
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <Link
                            href="/checkout"
                            className="block w-full bg-primary text-primary-foreground text-center py-3 rounded-lg font-medium hover:bg-primary/90 transition-colors mb-3"
                        >
                            Proceed to Checkout
                        </Link>
                        <Link
                            href="/products"
                            className="block w-full text-muted-foreground text-center py-3 rounded-lg font-medium hover:bg-accent hover:text-accent-foreground border border-transparent hover:border-border transition-all"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
