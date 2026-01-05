'use client';

import { notFound } from "next/navigation";
import Link from "next/link";
import { useState, useEffect, use } from "react";
import { Heart } from 'lucide-react';
import { Product } from "@/types";
import api from "@/lib/api";
import { useCartStore } from '@/store/useCartStore';
import { useWishlistStore } from "@/store/useWishlistStore";
import { useAuthStore } from "@/store/useAuthStore";
import { toast } from "sonner";

// Mock data fetching function (replace with actual API call)
async function getProduct(id: string): Promise<Product | null> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
            cache: 'no-store',
        });

        if (!res.ok) {
            if (res.status === 404) return null;
            throw new Error('Failed to fetch product');
        }

        return res.json();
    } catch (error) {
        console.error("Failed to fetch product:", error);
        return null;
    }
}

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const addToCart = useCartStore((state) => state.addToCart);
    const { addToWishlist, removeFromWishlist, isInWishlist, fetchWishlist } = useWishlistStore();
    const { isAuthenticated } = useAuthStore();

    const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);

    useEffect(() => {
        async function fetchProductData() {
            setLoading(true);
            const fetchedProduct = await getProduct(id);
            setProduct(fetchedProduct);

            if (fetchedProduct?.categoryId) {
                try {
                    const res = await api.get(`/products?categoryId=${fetchedProduct.categoryId}`);
                    // Handle paginated response structure
                    const products = res.data.data || [];
                    // Filter out current product and take top 4
                    const related = products.filter((p: Product) => p.id !== fetchedProduct.id).slice(0, 4);
                    setRelatedProducts(related);
                } catch (error) {
                    console.error("Failed to fetch related products", error);
                }
            }

            setLoading(false);
        }
        fetchProductData();
        if (isAuthenticated()) {
            fetchWishlist();
        }
    }, [id, isAuthenticated, fetchWishlist]);

    const handleWishlistToggle = () => {
        if (!isAuthenticated()) {
            toast.error("Please login to add to wishlist");
            return;
        }
        if (isInWishlist(id)) {
            removeFromWishlist(id);
        } else {
            addToWishlist(id);
        }
    };

    if (loading) {
        return <div className="container mx-auto py-20 text-center">Loading...</div>;
    }

    if (!product) {
        return <div className="container mx-auto py-20 text-center">Product not found</div>;
    }

    const isWishlisted = isInWishlist(id);

    return (
        <div className="container mx-auto py-10 px-4">
            <Link href="/products" className="inline-flex items-center text-sm text-slate-500 hover:text-slate-900 mb-6 transition-colors">
                ← Back to Products
            </Link>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                <div className="aspect-square bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 text-2xl overflow-hidden relative">
                    {product.image ? (
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover"
                        />
                    ) : (
                        <span>Product Image</span>
                    )}
                </div>
                <div>
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">{product.name}</h1>
                    <p className="text-2xl text-slate-700 mb-6">${Number(product.price).toFixed(2)}</p>
                    <p className="text-slate-600 mb-8 leading-relaxed">
                        {product.description}
                    </p>

                    <div className="flex gap-4">
                        <button
                            onClick={() => addToCart(product.id)}
                            className="flex-1 bg-slate-900 text-white py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
                        >
                            Add to Cart
                        </button>
                        <button
                            onClick={handleWishlistToggle}
                            className={`px-4 py-3 border rounded-lg transition-colors ${isWishlisted ? 'bg-red-50 border-red-200' : 'border-slate-300 hover:bg-slate-50'}`}
                        >
                            <Heart className={`h-6 w-6 ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
                        </button>
                    </div>

                    <div className="mt-8 border-t pt-8">
                        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
                            <span className="font-medium text-slate-900">Category:</span> {product.category?.name || 'Uncategorized'}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="font-medium text-slate-900">Stock:</span> {product.stock} units
                        </div>
                    </div>
                </div>
            </div>

            {relatedProducts.length > 0 && (
                <div className="border-t pt-12">
                    <h2 className="text-2xl font-bold mb-8">Related Products</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((relatedProduct) => (
                            <Link key={relatedProduct.id} href={`/products/${relatedProduct.id}`} className="group">
                                <div className="aspect-square bg-slate-100 rounded-lg mb-4 overflow-hidden relative">
                                    {relatedProduct.image ? (
                                        <img
                                            src={relatedProduct.image}
                                            alt={relatedProduct.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-slate-400">
                                            No Image
                                        </div>
                                    )}
                                </div>
                                <h3 className="font-medium text-slate-900 mb-1">{relatedProduct.name}</h3>
                                <p className="text-slate-600">${Number(relatedProduct.price).toFixed(2)}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
