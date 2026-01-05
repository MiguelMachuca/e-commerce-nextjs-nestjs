import { Product, Category } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductFilters } from "@/components/features/products/ProductFilters";
import { Pagination } from "@/components/ui/Pagination";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

interface ProductsResponse {
    data: Product[];
    meta: {
        total: number;
        page: number;
        lastPage: number;
    };
}

async function getProducts(searchParams: { [key: string]: string | string[] | undefined }): Promise<ProductsResponse> {
    try {
        const params = new URLSearchParams();
        if (searchParams.search) params.set("search", searchParams.search as string);
        if (searchParams.categoryId) params.set("categoryId", searchParams.categoryId as string);
        if (searchParams.minPrice) params.set("minPrice", searchParams.minPrice as string);
        if (searchParams.maxPrice) params.set("maxPrice", searchParams.maxPrice as string);
        if (searchParams.page) params.set("page", searchParams.page as string);

        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?${params.toString()}`, {
            cache: 'no-store',
        });

        if (!res.ok) {
            throw new Error('Failed to fetch products');
        }

        return res.json();
    } catch (error) {
        console.error('Error fetching products:', error);
        return { data: [], meta: { total: 0, page: 1, lastPage: 1 } };
    }
}

async function getCategories(): Promise<Category[]> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
            cache: 'no-store',
        });

        if (!res.ok) {
            return [];
        }

        return res.json();
    } catch (error) {
        console.error('Error fetching categories:', error);
        return [];
    }
}

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedSearchParams = await searchParams;
    const { data: products, meta } = await getProducts(resolvedSearchParams);
    const categories = await getCategories();

    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8 text-slate-900">Our Products</h1>

            <Suspense fallback={<div>Loading filters...</div>}>
                <ProductFilters categories={categories} />
            </Suspense>

            {products.length === 0 ? (
                <div className="text-center py-10 text-slate-500">
                    No products found matching your criteria.
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                price={Number(product.price)}
                                image={product.image || ''}
                            />
                        ))}
                    </div>
                    <Pagination totalPages={meta.lastPage} />
                </>
            )}
        </div>
    );
}
