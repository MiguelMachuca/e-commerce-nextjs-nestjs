"use client";

import { cn } from "@/lib/utils";
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';

interface ProductCardProps {
    id: string;
    name: string;
    price: number;
    image?: string | null;
}

export function ProductCard({ id, name, price, image }: ProductCardProps) {
    const addToCart = useCartStore((state) => state.addToCart);

    return (
        <div className="group relative border rounded-lg overflow-hidden bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow">
            <div className="aspect-square bg-muted relative overflow-hidden">
                {image ? (
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        Product Image
                    </div>
                )}
            </div>
            <div className="p-4">
                <h3 className="text-lg font-semibold text-card-foreground mb-1">
                    <Link href={`/products/${id}`}>
                        <span aria-hidden="true" className="absolute inset-0" />
                        {name}
                    </Link>
                </h3>
                <p className="text-muted-foreground mb-4">${price.toFixed(2)}</p>
                <button
                    onClick={(e) => {
                        e.preventDefault(); // Prevent navigation to product page
                        addToCart(id);
                    }}
                    className="w-full bg-primary text-primary-foreground py-2 rounded-md font-medium hover:bg-primary/90 transition-colors relative z-10"
                >
                    Add to Cart
                </button>
            </div>
        </div>
    );
}
