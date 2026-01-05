import { create } from 'zustand';
import api from '@/lib/api';
import { toast } from 'sonner';
import { Product } from '@/types';

interface WishlistItem {
    id: string;
    productId: string;
    product: Product;
}

interface WishlistState {
    items: WishlistItem[];
    isLoading: boolean;
    fetchWishlist: () => Promise<void>;
    addToWishlist: (productId: string) => Promise<void>;
    removeFromWishlist: (productId: string) => Promise<void>;
    isInWishlist: (productId: string) => boolean;
}

export const useWishlistStore = create<WishlistState>((set, get) => ({
    items: [],
    isLoading: false,
    fetchWishlist: async () => {
        set({ isLoading: true });
        try {
            const response = await api.get('/wishlist');
            set({ items: response.data.items || [] });
        } catch (error) {
            console.error('Failed to fetch wishlist:', error);
            set({ items: [] });
        } finally {
            set({ isLoading: false });
        }
    },
    addToWishlist: async (productId: string) => {
        try {
            await api.post('/wishlist/items', { productId });
            toast.success('Added to wishlist');
            get().fetchWishlist();
        } catch (error: any) {
            toast.error('Failed to add to wishlist');
        }
    },
    removeFromWishlist: async (productId: string) => {
        try {
            await api.delete(`/wishlist/items/${productId}`);
            toast.success('Removed from wishlist');
            get().fetchWishlist();
        } catch (error: any) {
            toast.error('Failed to remove from wishlist');
        }
    },
    isInWishlist: (productId: string) => {
        return get().items.some((item) => item.productId === productId);
    },
}));
