import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ProductCard } from "@/components/ui/ProductCard";
import { Product, Category } from "@/types";
import { HeroButtons } from "@/components/home/HeroButtons";

async function getFeaturedProducts(): Promise<Product[]> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/products?take=4`, {
            cache: 'no-store',
        });
        if (!res.ok) return [];
        const data = await res.json();
        return data.data || []; // Handle paginated response
    } catch (error) {
        console.error(error);
        return [];
    }
}

async function getCategories(): Promise<Category[]> {
    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/categories`, {
            cache: 'no-store',
        });
        if (!res.ok) return [];
        return res.json();
    } catch (error) {
        console.error(error);
        return [];
    }
}

export default async function Home() {
    const featuredProducts = await getFeaturedProducts();
    const categories = await getCategories();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="bg-slate-900 text-white py-20 md:py-32">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        Welcome to E-Store
                    </h1>
                    <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
                        Discover our curated collection of premium products. Quality meets affordability.
                    </p>
                    <div className="flex justify-center gap-4">
                        <HeroButtons />
                    </div>
                </div>
            </section>

            {/* Featured Products */}
            <section className="py-16 bg-background">
                <div className="container mx-auto px-4">
                    <div className="flex justify-between items-end mb-8">
                        <div>
                            <h2 className="text-3xl font-bold text-foreground">Featured Products</h2>
                            <p className="text-muted-foreground mt-2">Check out our latest arrivals</p>
                        </div>
                        <Link href="/products" className="text-primary font-medium hover:underline hidden md:block">
                            View All Products →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                        {featuredProducts.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                price={Number(product.price)}
                                image={product.image || ''}
                            />
                        ))}
                    </div>

                    <div className="mt-8 text-center md:hidden">
                        <Link href="/products" className="text-primary font-medium hover:underline">
                            View All Products →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-16 bg-muted/30">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Shop by Category</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {categories.map((category) => (
                            <Link
                                key={category.id}
                                href={`/products?categoryId=${category.id}`}
                                className="group block bg-card p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-border text-center"
                            >
                                <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                                    {category.name}
                                </h3>
                                <p className="text-muted-foreground mt-2 text-sm">
                                    {category.description || 'Explore products'}
                                </p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
