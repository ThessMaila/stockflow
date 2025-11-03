<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\Sale;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * Display a listing of orders.
     */
    public function index(Request $request)
    {
        $query = Order::with(['user', 'items.product']);

        // Filter by user (for clients)
        if ($request->user()->hasRole('client')) {
            $query->where('user_id', $request->user()->id);
        }

        // Filter by status
        if ($request->has('status')) {
            $query->where('status', $request->status);
        }

        // Filter by date range
        if ($request->has('start_date') && $request->has('end_date')) {
            $query->whereBetween('created_at', [$request->start_date, $request->end_date]);
        }

        $orders = $query->latest()->paginate($request->get('per_page', 15));

        return response()->json([
            'success' => true,
            'orders' => $orders,
        ]);
    }

    /**
     * Store a newly created order.
     */
    public function store(Request $request)
    {
        $request->validate([
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,id',
            'items.*.quantity' => 'required|integer|min:1',
            'delivery_type' => 'required|in:local,international',
            'destination_country' => 'required_if:delivery_type,international|string',
            'shipping_address' => 'nullable|string',
            'notes' => 'nullable|string',
        ]);

        DB::beginTransaction();

        try {
            // Create order
            $order = Order::create([
                'user_id' => $request->user()->id,
                'status' => 'pending',
                'delivery_type' => $request->delivery_type,
                'destination_country' => $request->destination_country,
                'delivery_fee' => 0,
                'subtotal' => 0,
                'tax' => 0,
                'shipping' => 0,
                'total' => 0,
                'shipping_address' => $request->shipping_address,
                'notes' => $request->notes,
            ]);

            // Create order items and check stock
            foreach ($request->items as $item) {
                $product = Product::findOrFail($item['product_id']);

                // Check stock availability
                if ($product->stock_quantity < $item['quantity']) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => "Insufficient stock for product: {$product->name}",
                    ], 400);
                }

                // Create order item
                OrderItem::create([
                    'order_id' => $order->id,
                    'product_id' => $product->id,
                    'quantity' => $item['quantity'],
                    'price' => $product->price,
                    'subtotal' => $product->price * $item['quantity'],
                ]);

                // Note: Stock will be decreased when order is confirmed by vendor
            }

            // Calculate totals
            $order->calculateTotals();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Order created successfully',
                'order' => $order->load(['items.product', 'user']),
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to create order: ' . $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Display the specified order.
     */
    public function show(Request $request, Order $order)
    {
        // Check authorization
        if ($request->user()->hasRole('client') && $order->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        return response()->json([
            'success' => true,
            'order' => $order->load(['items.product', 'user']),
        ]);
    }

    /**
     * Update order status.
     */
    public function updateStatus(Request $request, Order $order)
    {
        $request->validate([
            'status' => 'required|in:pending,confirmed,processing,shipped,delivered,cancelled',
        ]);

        $oldStatus = $order->status;
        $order->status = $request->status;

        if ($request->status === 'confirmed' && $oldStatus === 'pending') {
            $order->confirmed_at = now();
            
            // Decrease stock when order is confirmed
            foreach ($order->items as $item) {
                $product = $item->product;
                if ($product->stock_quantity < $item->quantity) {
                    return response()->json([
                        'success' => false,
                        'message' => "Stock insuffisant pour: {$product->name}",
                    ], 400);
                }
                $product->decreaseStock($item->quantity);
            }
            
            // Create sale record
            Sale::create([
                'order_id' => $order->id,
                'user_id' => $order->user_id,
                'amount' => $order->total,
                'sale_date' => now()->toDateString(),
            ]);
        } elseif ($request->status === 'shipped') {
            $order->shipped_at = now();
        } elseif ($request->status === 'delivered') {
            $order->delivered_at = now();
        } elseif ($request->status === 'cancelled') {
            // Restore stock only if order was confirmed
            if ($oldStatus === 'confirmed' || $oldStatus === 'shipped') {
                foreach ($order->items as $item) {
                    $item->product->increaseStock($item->quantity);
                }
            }
        }

        $order->save();

        return response()->json([
            'success' => true,
            'message' => 'Order status updated successfully',
            'order' => $order->load(['items.product', 'user']),
        ]);
    }

    /**
     * Cancel order.
     */
    public function cancel(Request $request, Order $order)
    {
        // Check authorization
        if ($request->user()->hasRole('client') && $order->user_id !== $request->user()->id) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized',
            ], 403);
        }

        if ($order->status !== 'pending') {
            return response()->json([
                'success' => false,
                'message' => 'Only pending orders can be cancelled',
            ], 400);
        }

        // Restore stock
        foreach ($order->items as $item) {
            $item->product->increaseStock($item->quantity);
        }

        $order->cancel();

        return response()->json([
            'success' => true,
            'message' => 'Order cancelled successfully',
            'order' => $order->fresh(['items.product', 'user']),
        ]);
    }
}
