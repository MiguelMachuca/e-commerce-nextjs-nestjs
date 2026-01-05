"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/useAuthStore';
import { Plus, Trash2, Edit } from 'lucide-react';
import { toast } from 'sonner';

interface Product {
    id: string;
    name: string;
    price: number;
    stock: number;
    image: string | null;
    category?: {
        name: string;
    };
}

export default function AdminProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const { token } = useAuthStore();

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?limit=100`); // Fetching more for admin
            if (!res.ok) throw new Error('Failed to fetch products');
            const data = await res.json();
            // Handle both array (legacy) and paginated response { data: [...] }
            setProducts(Array.isArray(data) ? data : data.data || []);
        } catch (err) {
            console.error(err);
            toast.error('Failed to load products');
        } finally {
            setIsLoading(false);
        }
    };

    const handleDeleteProduct = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to delete product');
            }

            toast.success('Product deleted successfully');
            setProducts(products.filter(p => p.id !== id));
        } catch (err) {
            console.error(err);
            toast.error('Failed to delete product');
        }
    };

    if (isLoading) return <div className="p-10 text-center">Loading products...</div>;

    return (
        <div className="container mx-auto py-10 px-4">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Products Management</h1>
                <Link
                    href="/admin/products/create"
                    className="bg-slate-900 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-slate-800 transition-colors"
                >
                    <Plus className="h-4 w-4" />
                    Add Product
                </Link>
            </div>

            <div className="bg-card text-card-foreground rounded-lg shadow overflow-hidden border border-border">
                <table className="w-full text-left">
                    <thead className="bg-muted border-b border-border">
                        <tr>
                            <th className="p-4 font-medium text-muted-foreground">Image</th>
                            <th className="p-4 font-medium text-muted-foreground">Name</th>
                            <th className="p-4 font-medium text-muted-foreground">Price</th>
                            <th className="p-4 font-medium text-muted-foreground">Stock</th>
                            <th className="p-4 font-medium text-muted-foreground">Category</th>
                            <th className="p-4 font-medium text-muted-foreground text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {products.map((product) => (
                            <tr key={product.id} className="hover:bg-muted/50">
                                <td className="p-4">
                                    <div className="h-12 w-12 bg-muted rounded overflow-hidden flex items-center justify-center text-xs text-muted-foreground">
                                        {product.image ? (
                                            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                                        ) : (
                                            "No Img"
                                        )}
                                    </div>
                                </td>
                                <td className="p-4 font-medium">{product.name}</td>
                                <td className="p-4">${Number(product.price).toFixed(2)}</td>
                                <td className="p-4">{product.stock}</td>
                                <td className="p-4 text-muted-foreground">{product.category?.name || '-'}</td>
                                <td className="p-4 text-right">
                                    <div className="flex justify-end gap-2">
                                        {/* Edit button placeholder - can be implemented later */}
                                        <Link href={`/admin/products/${product.id}`} className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded transition-colors" title="Edit">
                                            <Edit className="h-4 w-4" />
                                        </Link>
                                        <button
                                            onClick={() => handleDeleteProduct(product.id)}
                                            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {products.length === 0 && (
                            <tr>
                                <td colSpan={6} className="p-8 text-center text-muted-foreground">
                                    No products found. Create one to get started.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
