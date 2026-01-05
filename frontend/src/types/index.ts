export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    stock: number;
    image?: string | null;
    createdAt: string;
    updatedAt: string;
    category?: Category;
    categoryId?: string;
}
export interface Category {
    id: string;
    name: string;
    description?: string;
}
