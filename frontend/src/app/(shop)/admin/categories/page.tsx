"use client";

import { useState, useEffect } from 'react';
import { useAuthStore } from '@/store/useAuthStore';

interface Category {
    id: string;
    name: string;
    description: string | null;
    _count?: {
        products: number;
    };
}

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        try {
            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`);
            if (!res.ok) throw new Error('Failed to fetch categories');
            const data = await res.json();
            setCategories(Array.isArray(data) ? data : data.data || []);
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateCategory = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            // Get token from auth store
            const token = useAuthStore.getState().token;

            const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({ name: newCategoryName }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.message || 'Failed to create category');
            }

            setNewCategoryName('');
            fetchCategories();
        } catch (err: any) {
            setError(err.message);
        }
    };

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="container mx-auto py-10">
            <h1 className="text-3xl font-bold mb-8">Categories</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* List */}
                <div className="bg-card text-card-foreground p-6 rounded-lg shadow border border-border">
                    <h2 className="text-xl font-semibold mb-4">Existing Categories</h2>
                    <ul className="space-y-2">
                        {categories.map((category) => (
                            <li key={category.id} className="flex justify-between items-center p-3 bg-muted rounded">
                                <span>{category.name}</span>
                                <span className="text-sm text-muted-foreground">
                                    {category._count?.products || 0} products
                                </span>
                            </li>
                        ))}
                        {categories.length === 0 && (
                            <li className="text-muted-foreground">No categories found.</li>
                        )}
                    </ul>
                </div>

                {/* Create Form */}
                <div className="bg-card text-card-foreground p-6 rounded-lg shadow border border-border h-fit">
                    <h2 className="text-xl font-semibold mb-4">Add New Category</h2>
                    {error && (
                        <div className="bg-destructive/10 text-destructive p-3 rounded-md text-sm mb-4 border border-destructive/20">
                            {error}
                        </div>
                    )}
                    <form onSubmit={handleCreateCategory} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-foreground">Name</label>
                            <input
                                type="text"
                                required
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                                className="mt-1 block w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
                        >
                            Create Category
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
