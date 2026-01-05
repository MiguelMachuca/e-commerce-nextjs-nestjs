"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { Button } from "@/components/ui/Button";
import { Trash2, ShoppingCart } from "lucide-react";

export default function WishlistPage() {
    const { items, fetchWishlist, removeFromWishlist, isLoading } = useWishlistStore();
    const { isAuthenticated } = useAuthStore();
    const { addToCart } = useCartStore();

    useEffect(() => {
        if (isAuthenticated()) {
            fetchWishlist();
        }
    }, [isAuthenticated, fetchWishlist]);

    if (!isAuthenticated()) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Please log in to view your wishlist</h1>
                <Link href="/login">
                    <Button>Go to Login</Button>
                </Link>
            </div>
        );
    }

    if (isLoading && items.length === 0) {
        return <div className="container mx-auto py-20 text-center">Loading wishlist...</div>;
    }

    if (items.length === 0) {
        return (
            <div className="container mx-auto py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Your wishlist is empty</h1>
                <Link href="/products">
                    <Button variant="link">Browse Products</Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {items.map((item) => (
                    <div key={item.id} className="border border-border rounded-lg p-4 flex flex-col gap-4 bg-card text-card-foreground shadow-sm">
                        <div className="aspect-square bg-muted rounded-md flex items-center justify-center text-muted-foreground overflow-hidden relative">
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
                            <Link href={`/products/${item.product.id}`} className="font-semibold text-lg hover:underline text-foreground">
                                {item.product.name}
                            </Link>
                            <p className="text-muted-foreground font-medium mt-1">
                                ${Number(item.product.price).toFixed(2)}
                            </p>
                        </div>
                        <div className="flex gap-2 mt-auto">
                            <Button
                                className="flex-1"
                                onClick={() => addToCart(item.product.id)}
                            >
                                <ShoppingCart className="mr-2 h-4 w-4" /> Add to Cart
                            </Button>
                            <Button
                                variant="destructive"
                                size="icon"
                                onClick={() => removeFromWishlist(item.product.id)}
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
