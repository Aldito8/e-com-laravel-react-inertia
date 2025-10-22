import React, { useState } from "react";
import AppLayout from "@/layouts/app-layout";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Product } from "@/types/product";
import { Button } from "@/components/ui/button";
import { BreadcrumbItem } from "@/types";
import { Heart, HeartCrack } from "lucide-react";

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products',
        href: '/products',
    }
];


export default function Detail() {
    const [liked, setLiked] = useState(false)
    const handleLikeButton = (e: React.FormEvent) => {
        e.preventDefault()
        setLiked(!liked)
    }

    const { product } = usePage<{ product: Product }>().props;

    const { data, setData, post, processing, delete: destroy } = useForm<{
        product_id: number,
        quantity: number
    }>({
        product_id: 0,
        quantity: 0
    })

    const handleDelete = (id: number, name: string) => {
        if (confirm(`Delete Product ${id} . ${name}`)) {
            destroy(`/products/${id}/destroy`)
        }
    }

    const handleAddToCart = (productId: number) => {
        setData({ product_id: productId, quantity: 1 })
        console.log(data)
        post(route('cart.store'))
    }

    return (
        <AppLayout breadcrumbs={
            [
                ...breadcrumbs,
                { title: `Product ${product.name}`, href: '#' }
            ]
        }>
            <Head title={`Detail Produk - ${product.name}`} />

            <div className="max-w-3xl ml-2 py-8">
                <Card>
                    <CardHeader>
                        <CardTitle className="text-2xl font-bold">{product.name}</CardTitle>
                        <CardDescription>ID Produk: {product.id}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {product.image_url && (<img src={`/${product.image_url}`} alt="" />)}
                        <p><strong>Price:</strong> Rp {product.price?.toLocaleString() || "-"}</p>
                        <p><strong>Description:</strong> {product.description || "Tidak ada deskripsi"}</p>
                        <div className="flex w-full justify-end">
                            <Button
                                // hidden
                                disabled={processing}
                                onClick={() => handleDelete(product.id, product.name)}
                                variant='destructive'
                            >
                                Delete
                            </Button>
                            <Link
                                // hidden={true}
                                href={route('products.edit', { id: product.id })}>
                                <Button variant='link'>Update</Button>
                            </Link>
                            <Button
                                hidden
                                variant={"outline"}
                                onClick={() => handleAddToCart(product.id)}>
                                Add to Cart
                            </Button>
                            <Link
                                hidden
                            >
                                <Button onClick={handleLikeButton} className={liked ? 'bg-blue-300' : 'bg-green-200'}>
                                    {liked ? <Heart /> : <HeartCrack />}
                                </Button>
                            </Link>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
