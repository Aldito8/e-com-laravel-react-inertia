import type { PageProps as InertiaPageProps } from '@inertiajs/core';

export interface Category {
    id: number;
    name: string;
}

export interface Product {
    id: number;
    category_id: string;
    name: string;
    description: string;
    price: string;
    stock: number;
    image_url: string;
    status: string;
}

export interface PageProps extends InertiaPageProps {
    products: Product[],
    flash: {
        message?: string
    }
}

export interface flash extends InertiaPageProps {
    message?: string
}
