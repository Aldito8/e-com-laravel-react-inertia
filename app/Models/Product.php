<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Product extends Model
{
    use HasFactory;

    protected $fillable = [
        'category_id',
        'name',
        'slug',
        'description',
        'price',
        'stock',
        'status',
        'image_url'
    ];

    // protected static function booted()
    // {
    //     static::creating(function ($product) {
    //         $baseSlug = Str::slug($product->name);
    //         $slug = $baseSlug;
    //         $count = 1;

    //         while (Product::where('slug', $slug)->exists()) {
    //             $slug = $baseSlug . '-' . $count++;
    //         }

    //         $product->slug = $slug;
    //     });
    // }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function reviews()
    {
        return $this->hasMany(Review::class);
    }
}
