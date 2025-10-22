import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Cart',
        href: '#',
    },
];

export default function Index() {
    const { cartItem } = usePage().props as any;
    console.log(cartItem)

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Cart" />
        </AppLayout>
    );
}
