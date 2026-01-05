import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { jwtDecode } from 'jwt-decode';

interface User {
    id: string;
    email: string;
    name?: string;
    role: string;
}

interface AuthState {
    token: string | null;
    user: User | null;
    login: (token: string) => void;
    logout: () => void;
    isAuthenticated: () => boolean;
}

export const useAuthStore = create<AuthState>()(
    persist(
        (set, get) => ({
            token: null,
            user: null,
            login: (token: string) => {
                try {
                    const decoded: any = jwtDecode(token);
                    // Assuming the backend returns user info in the token or we fetch it separately.
                    // For now, let's assume basic info is in the token payload or we set it later.
                    // Adjusting to match the backend JWT payload structure { email, sub, role }
                    const user: User = {
                        id: decoded.sub,
                        email: decoded.email,
                        name: decoded.name, // Optional if present
                        role: decoded.role,
                    };
                    set({ token, user });
                } catch (error) {
                    console.error("Invalid token", error);
                }
            },
            logout: () => set({ token: null, user: null }),
            isAuthenticated: () => !!get().token,
        }),
        {
            name: 'auth-storage',
        }
    )
);
