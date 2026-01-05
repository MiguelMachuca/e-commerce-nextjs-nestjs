import { create } from 'zustand';
import api from '@/lib/api';
import { toast } from 'sonner';

export interface CartItem {
    id: string;
    productId: string;
    quantity: number;
    product: {
        id: string;
        name: string;
        price: number;
        image?: string | null;
    };
}

interface CartState {
    items: CartItem[];
    isLoading: boolean;
    fetchCart: () => Promise<void>;
    addToCart: (productId: string, quantity?: number) => Promise<void>;
    removeFromCart: (itemId: string) => Promise<void>;
    updateQuantity: (itemId: string, quantity: number) => Promise<void>;
    clearCart: () => void; // For local clear on logout or order success
}

export const useCartStore = create<CartState>((set, get) => ({
    items: [],
    isLoading: false,
    fetchCart: async () => {
        set({ isLoading: true });
        try {
            const response = await api.get('/cart');
            set({ items: response.data.items || [] });
        } catch (error: any) {
            if (error.response?.status === 401) {
                // Token expired or invalid
                set({ items: [] });
                return;
            }
            console.error('Failed to fetch cart:', error);
            set({ items: [] });
        } finally {
            set({ isLoading: false });
        }
    },
    addToCart: async (productId: string, quantity = 1) => {
        // Check authentication
        const { token } = JSON.parse(localStorage.getItem('auth-storage') || '{}').state || {};

        if (!token) {
            toast.error('Please login to add items to cart');
            // Optional: You could trigger a redirect here if you had access to router, 
            // or dispatch a global event. For now, a toast is better than a 401 error.
            window.location.href = '/login?redirect=/products/' + productId;
            return;
        }

        try {
            // Optimistic update (optional, but complex with backend sync)
            // For now, simple wait for backend
            await api.post('/cart/items', { productId, quantity });
            toast.success('Added to cart');
            get().fetchCart(); // Refresh cart
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to add to cart');
        }
    },
    removeFromCart: async (itemId: string) => {
        try {
            await api.delete(`/cart/items/${itemId}`);
            toast.success('Removed from cart');
            get().fetchCart(); // Refresh cart
        } catch (error: any) {
            toast.error('Failed to remove item');
        }
    },
    updateQuantity: async (itemId: string, quantity: number) => {
        try {
            await api.patch(`/cart/items/${itemId}`, { quantity });
            get().fetchCart();
        } catch (error: any) {
            toast.error('Failed to update quantity');
        }
    },
    clearCart: () => set({ items: [] }),
}));
