"use client";

import Link from "next/link";
import { ShoppingCart, Menu, X, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/useAuthStore";
import { useCartStore } from "@/store/useCartStore";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

export function Navbar() {
    const { user, logout, isAuthenticated } = useAuthStore();
    const { items, fetchCart } = useCartStore();
    const [mounted, setMounted] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isAuthenticated()) {
            fetchCart();
        }
    }, [isAuthenticated, fetchCart]);

    const cartItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

    if (!mounted) {
        return (
            <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
                <div className="container flex h-14 items-center justify-between">
                    <div className="flex items-center gap-6">
                        <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
                            <span>E-Store</span>
                        </Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-20 h-8 bg-slate-100 rounded animate-pulse"></div>
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container flex h-14 items-center justify-between">
                <div className="flex items-center gap-6">
                    <Link href="/" className="flex items-center space-x-2 font-bold text-xl">
                        <span>E-Store</span>
                    </Link>
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="/" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            Home
                        </Link>
                        <Link href="/products" className="transition-colors hover:text-foreground/80 text-foreground/60">
                            Products
                        </Link>
                        {user?.role === 'ADMIN' && (
                            <Link href="/admin" className="transition-colors hover:text-foreground/80 text-blue-600 font-semibold">
                                Admin Dashboard
                            </Link>
                        )}
                    </nav>
                </div>
                <div className="flex items-center gap-4">
                    {isAuthenticated() ? (
                        <div className="flex items-center gap-4">
                            <span className="text-sm font-medium hidden md:block">
                                Hi, {user?.name || user?.email}
                            </span>
                            <Link href="/profile">
                                <Button variant="ghost" size="sm" className="hidden md:inline-flex">
                                    Profile
                                </Button>
                            </Link>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => {
                                    logout();
                                    window.location.href = '/';
                                }}
                                className="text-red-500 hover:text-red-600 hover:bg-red-50 hidden md:inline-flex"
                            >
                                Logout
                            </Button>
                            <Link href="/wishlist">
                                <Button variant="ghost" size="icon">
                                    <Heart className="h-5 w-5" />
                                    <span className="sr-only">Wishlist</span>
                                </Button>
                            </Link>
                            <Link href="/cart">
                                <Button variant="ghost" size="icon" className="relative">
                                    <ShoppingCart className="h-5 w-5" />
                                    {cartItemCount > 0 && (
                                        <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                                            {cartItemCount}
                                        </span>
                                    )}
                                    <span className="sr-only">Cart</span>
                                </Button>
                            </Link>
                        </div>
                    ) : (
                        <div className="hidden md:flex items-center gap-4">
                            <Link href="/login">
                                <Button variant="ghost" size="sm">Login</Button>
                            </Link>
                            <Link href="/register">
                                <Button size="sm">Register</Button>
                            </Link>
                        </div>
                    )}
                    <ThemeToggle />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="md:hidden"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                        <span className="sr-only">Menu</span>
                    </Button>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="md:hidden border-t p-4 bg-background">
                    <nav className="flex flex-col gap-4">
                        <Link href="/" className="text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                            Home
                        </Link>
                        <Link href="/products" className="text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                            Products
                        </Link>
                        {user?.role === 'ADMIN' && (
                            <Link href="/admin" className="text-sm font-medium text-blue-600" onClick={() => setIsMobileMenuOpen(false)}>
                                Admin Dashboard
                            </Link>
                        )}
                        <hr />
                        {isAuthenticated() ? (
                            <>
                                <div className="text-sm font-medium text-slate-500">
                                    Signed in as {user?.email}
                                </div>
                                <Link href="/profile" className="text-sm font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                                    My Profile
                                </Link>
                                <Button
                                    variant="destructive"
                                    size="sm"
                                    className="w-full justify-start"
                                    onClick={() => {
                                        logout();
                                        setIsMobileMenuOpen(false);
                                        window.location.href = '/';
                                    }}
                                >
                                    Logout
                                </Button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Button variant="outline" className="w-full">Login</Button>
                                </Link>
                                <Link href="/register" onClick={() => setIsMobileMenuOpen(false)}>
                                    <Button className="w-full">Register</Button>
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            )}
        </header>
    );
}
