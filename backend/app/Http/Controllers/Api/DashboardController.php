<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\Sale;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class DashboardController extends Controller
{
    /**
     * Get dashboard statistics.
     */
    public function statistics(Request $request)
    {
        $user = $request->user();

        $stats = [
            'total_sales' => 0,
            'total_orders' => 0,
            'total_products' => 0,
            'total_customers' => 0,
            'low_stock_products' => 0,
            'pending_orders' => 0,
        ];

        if ($user->hasRole('admin')) {
            $stats['total_sales'] = Sale::sum('amount');
            $stats['total_orders'] = Order::count();
            $stats['total_products'] = Product::count();
            $stats['total_customers'] = User::role('client')->count();
            $stats['low_stock_products'] = Product::lowStock()->count();
            $stats['pending_orders'] = Order::where('status', 'pending')->count();
        } elseif ($user->hasRole('vendeur')) {
            $stats['total_orders'] = Order::count();
            $stats['total_products'] = Product::count();
            $stats['low_stock_products'] = Product::lowStock()->count();
            $stats['pending_orders'] = Order::where('status', 'pending')->count();
        } else {
            $stats['total_orders'] = Order::where('user_id', $user->id)->count();
            $stats['pending_orders'] = Order::where('user_id', $user->id)
                ->where('status', 'pending')
                ->count();
        }

        return response()->json([
            'success' => true,
            'statistics' => $stats,
        ]);
    }

    /**
     * Get daily sales data for charts.
     */
    public function dailySales(Request $request)
    {
        $days = $request->get('days', 7);

        $sales = Sale::select(
                DB::raw('DATE(sale_date) as date'),
                DB::raw('SUM(amount) as total')
            )
            ->where('sale_date', '>=', now()->subDays($days))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        // Fill missing dates with 0
        $data = [];
        for ($i = $days - 1; $i >= 0; $i--) {
            $date = now()->subDays($i)->format('Y-m-d');
            $sale = $sales->firstWhere('date', $date);
            $data[] = [
                'date' => $date,
                'total' => $sale ? $sale->total : 0,
            ];
        }

        return response()->json([
            'success' => true,
            'sales' => $data,
        ]);
    }

    /**
     * Get top selling products.
     */
    public function topProducts(Request $request)
    {
        $limit = $request->get('limit', 5);

        $products = Product::select('products.*', DB::raw('SUM(order_items.quantity) as total_sold'))
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.status', '!=', 'cancelled')
            ->groupBy('products.id')
            ->orderByDesc('total_sold')
            ->limit($limit)
            ->with('category')
            ->get();

        return response()->json([
            'success' => true,
            'products' => $products,
        ]);
    }

    /**
     * Get recent orders.
     */
    public function recentOrders(Request $request)
    {
        $limit = $request->get('limit', 10);
        $user = $request->user();

        $query = Order::with(['user', 'items.product']);

        if ($user->hasRole('client')) {
            $query->where('user_id', $user->id);
        }

        $orders = $query->latest()->limit($limit)->get();

        return response()->json([
            'success' => true,
            'orders' => $orders,
        ]);
    }

    /**
     * Get low stock alerts.
     */
    public function lowStockAlerts()
    {
        $products = Product::with('category')->lowStock()->get();

        return response()->json([
            'success' => true,
            'products' => $products,
        ]);
    }

    /**
     * Get sales by category.
     */
    public function salesByCategory(Request $request)
    {
        $days = $request->get('days', 30);

        $sales = DB::table('categories')
            ->select('categories.name', DB::raw('SUM(order_items.subtotal) as total'))
            ->join('products', 'categories.id', '=', 'products.category_id')
            ->join('order_items', 'products.id', '=', 'order_items.product_id')
            ->join('orders', 'order_items.order_id', '=', 'orders.id')
            ->where('orders.created_at', '>=', now()->subDays($days))
            ->where('orders.status', '!=', 'cancelled')
            ->groupBy('categories.id', 'categories.name')
            ->get();

        return response()->json([
            'success' => true,
            'sales' => $sales,
        ]);
    }
}
