'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { useAuthStore } from '@/store/useAuthStore';
import { PayPalButton } from '@/components/checkout/PayPalButton';

export default function CheckoutPage() {
    const router = useRouter();
    const { items, fetchCart, clearCart } = useCartStore();
    const { isAuthenticated } = useAuthStore();
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isAuthenticated()) {
            fetchCart();
        } else {
            router.push('/login?redirect=/checkout');
        }
    }, [isAuthenticated, fetchCart, router]);

    const total = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

    const [address, setAddress] = useState({
        address: '',
        city: '',
        postalCode: '',
        country: '',
    });

    const handleAddressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setAddress({ ...address, [e.target.name]: e.target.value });
    };

    const isAddressValid = address.address && address.city && address.postalCode && address.country;

    if (items.length === 0) {
        return <div className="container mx-auto py-20 text-center">Your cart is empty. Redirecting...</div>;
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <Link href="/cart" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors">
                ← Back to Cart
            </Link>
            <h1 className="text-3xl font-bold mb-8">Checkout</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                    <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground">Address</label>
                            <input
                                type="text"
                                name="address"
                                value={address.address}
                                onChange={handleAddressChange}
                                className="mt-1 block w-full rounded-md border-input bg-background border px-3 py-2 shadow-sm focus:border-ring focus:ring-ring focus:outline-none focus:ring-1"
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-foreground">City</label>
                                <input
                                    type="text"
                                    name="city"
                                    value={address.city}
                                    onChange={handleAddressChange}
                                    className="mt-1 block w-full rounded-md border-input bg-background border px-3 py-2 shadow-sm focus:border-ring focus:ring-ring focus:outline-none focus:ring-1"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-foreground">Postal Code</label>
                                <input
                                    type="text"
                                    name="postalCode"
                                    value={address.postalCode}
                                    onChange={handleAddressChange}
                                    className="mt-1 block w-full rounded-md border-input bg-background border px-3 py-2 shadow-sm focus:border-ring focus:ring-ring focus:outline-none focus:ring-1"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-foreground">Country</label>
                            <input
                                type="text"
                                name="country"
                                value={address.country}
                                onChange={handleAddressChange}
                                className="mt-1 block w-full rounded-md border-input bg-background border px-3 py-2 shadow-sm focus:border-ring focus:ring-ring focus:outline-none focus:ring-1"
                                required
                            />
                        </div>
                    </form>
                </div>
                <div>
                    <div className="border p-6 rounded-lg bg-card text-card-foreground shadow-sm">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="space-y-2 mb-4">
                            {items.map((item) => (
                                <div key={item.id} className="flex justify-between text-sm">
                                    <span>{item.product.name} x {item.quantity}</span>
                                    <span>${(Number(item.product.price) * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t pt-4 flex justify-between font-bold text-lg mb-6">
                            <span>Total</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="mt-6">
                            {isAddressValid ? (
                                <PayPalButton amount={total} address={address} />
                            ) : (
                                <div className="text-center text-destructive text-sm">
                                    Please fill in all shipping details to proceed with payment.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
