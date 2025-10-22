<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cartItem = CartItem::all();
        return Inertia::render('Cart/Index', compact('cartItem'));
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity'   => 'required|integer|min:1',
        ]);

        $user = Auth::user();
        $product = Product::findOrFail($validated['product_id']);

        $cart = Cart::firstOrCreate(['user_id' => $user->id]);

        $cartItem = $cart->items()->where('product_id', $product->id)->first();

        if ($cartItem) {
            $newQuantity = $cartItem->quantity + $validated['quantity'];

            $cartItem->update([
                'quantity' => $newQuantity,
                'subtotal' => $newQuantity * $product->price,
            ]);
        } else {
            $cart->items()->create([
                'product_id' => $product->id,
                'quantity'   => $validated['quantity'],
                'subtotal'   => $product->price * $validated['quantity'],
            ]);
        }

        $cart->update([
            'total' => $cart->items()->sum('subtotal'),
        ]);

        return back()->with('success', 'Produk berhasil ditambahkan ke keranjang!');
    }
}
