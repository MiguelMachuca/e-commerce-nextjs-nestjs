import Link from 'next/link';
import { Package, List, PlusCircle } from 'lucide-react';

export default function AdminDashboard() {
    return (
        <div className="container mx-auto py-10 px-4">
            <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Product Management */}
                <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md border border-border hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full">
                            <Package className="h-6 w-6" />
                        </div>
                        <h2 className="text-xl font-semibold">Products</h2>
                    </div>
                    <p className="text-muted-foreground mb-6">Manage your product catalog, add new items, or update stock.</p>
                    <div className="flex flex-col gap-2">
                        <Link
                            href="/admin/products"
                            className="flex items-center gap-2 text-primary hover:underline"
                        >
                            <List className="h-4 w-4" />
                            Manage Products
                        </Link>
                        {/* Add link to product list if exists, or reuse public list with admin controls */}
                    </div>
                </div>

                {/* Category Management */}
                <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md border border-border hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full">
                            <List className="h-6 w-6" />
                        </div>
                        <h2 className="text-xl font-semibold">Categories</h2>
                    </div>
                    <p className="text-muted-foreground mb-6">Organize your products into categories for better navigation.</p>
                    <div className="flex flex-col gap-2">
                        <Link
                            href="/admin/categories"
                            className="flex items-center gap-2 text-primary hover:underline"
                        >
                            <List className="h-4 w-4" />
                            Manage Categories
                        </Link>
                    </div>
                </div>

                {/* Order Management */}
                <div className="bg-card text-card-foreground p-6 rounded-lg shadow-md border border-border hover:shadow-lg transition-shadow">
                    <div className="flex items-center gap-4 mb-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-full">
                            <List className="h-6 w-6" />
                        </div>
                        <h2 className="text-xl font-semibold">Orders</h2>
                    </div>
                    <p className="text-muted-foreground mb-6">View and manage customer orders and status.</p>
                    <div className="flex flex-col gap-2">
                        <Link
                            href="/admin/orders"
                            className="flex items-center gap-2 text-primary hover:underline"
                        >
                            <List className="h-4 w-4" />
                            Manage Orders
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
