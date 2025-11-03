<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'user_id',
        'order_number',
        'status',
        'delivery_type',
        'destination_country',
        'delivery_fee',
        'subtotal',
        'tax',
        'shipping',
        'total',
        'shipping_address',
        'notes',
        'confirmed_at',
        'shipped_at',
        'delivered_at',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'delivery_fee' => 'decimal:2',
        'subtotal' => 'decimal:2',
        'tax' => 'decimal:2',
        'shipping' => 'decimal:2',
        'total' => 'decimal:2',
        'confirmed_at' => 'datetime',
        'shipped_at' => 'datetime',
        'delivered_at' => 'datetime',
    ];

    /**
     * Boot the model.
     */
    protected static function boot()
    {
        parent::boot();

        static::creating(function ($order) {
            if (empty($order->order_number)) {
                $order->order_number = 'ORD-' . strtoupper(uniqid());
            }
        });
    }

    /**
     * Get the user that owns the order.
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get the order items for the order.
     */
    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    /**
     * Get the sale for the order.
     */
    public function sale()
    {
        return $this->hasOne(Sale::class);
    }

    /**
     * Calculate order totals.
     */
    public function calculateTotals()
    {
        $this->subtotal = $this->items->sum('subtotal');
        $this->tax = $this->subtotal * 0.20; // 20% tax
        
        // Calculer les frais de livraison selon le type
        $this->delivery_fee = $this->calculateDeliveryFee();
        
        $this->total = $this->subtotal + $this->tax + $this->shipping + $this->delivery_fee;
        $this->save();
    }

    /**
     * Calculate delivery fee based on delivery type.
     */
    public function calculateDeliveryFee()
    {
        if ($this->delivery_type === 'international') {
            // Frais pour expédition internationale (hors du pays)
            return 50000; // 50 000 FCFA
        } else {
            // Frais pour livraison locale (dans le pays)
            return 5000; // 5 000 FCFA
        }
    }

    /**
     * Confirm the order.
     */
    public function confirm()
    {
        $this->status = 'confirmed';
        $this->confirmed_at = now();
        $this->save();
    }

    /**
     * Ship the order.
     */
    public function ship()
    {
        $this->status = 'shipped';
        $this->shipped_at = now();
        $this->save();
    }

    /**
     * Deliver the order.
     */
    public function deliver()
    {
        $this->status = 'delivered';
        $this->delivered_at = now();
        $this->save();
    }

    /**
     * Cancel the order.
     */
    public function cancel()
    {
        $this->status = 'cancelled';
        $this->save();
    }
}
