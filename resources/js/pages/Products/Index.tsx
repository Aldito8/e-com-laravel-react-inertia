import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, Link, usePage } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bell } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader } from '@/components/ui/card';
import type { PageProps } from '@/types/product';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    },
];

export default function Index() {
    const { products, flash } = usePage<PageProps>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products" />

            <div className="m-4">
                <Link href={route('products.create')}>
                    <Button>Create a product</Button>
                </Link>
            </div>

            {flash?.message && (
                <div className="m-4">
                    <Alert variant="default">
                        <Bell className="h-4 w-4" />
                        <AlertTitle>Notification!</AlertTitle>
                        <AlertDescription>{flash.message}</AlertDescription>
                    </Alert>
                </div>
            )}

            <div className="grid md:grid-cols-3 gap-6 mx-4">
                {products.length > 0 ? (
                    products.map((item) => (
                        <Link key={item.id} href={route('products.detail', { id: item.id })}>
                            <Card>
                                <CardHeader>
                                    {item.image_url &&
                                        <img src={`/${item.image_url}`} alt="" className='h-60 rounded-lg border-2' />
                                    }
                                    <h2 className="font-semibold">{item.name}</h2>
                                    <CardDescription className='line-clamp-2'>{item.description}</CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <p>Rp. {item.price.toLocaleString('id-ID')}</p>
                                    <p>Stok: {item.stock}</p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))
                ) : (
                    <h2 className="m-4">No Product</h2>
                )}
            </div>
        </AppLayout>
    );
}
