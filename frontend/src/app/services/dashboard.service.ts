import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, interval } from 'rxjs';
import { switchMap, startWith } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export interface Statistics {
  total_sales: number;
  total_orders: number;
  total_products: number;
  total_customers: number;
  low_stock_products: number;
  pending_orders: number;
}

export interface DailySale {
  date: string;
  total: number;
}

export interface TopProduct {
  id: number;
  name: string;
  total_sold: number;
  price: number;
  category?: any;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = `${environment.apiUrl}/dashboard`;

  constructor(private http: HttpClient) {}

  getStatistics(): Observable<{ success: boolean; statistics: Statistics }> {
    return this.http.get<{ success: boolean; statistics: Statistics }>(`${this.apiUrl}/statistics`);
  }

  getDailySales(days: number = 7): Observable<{ success: boolean; sales: DailySale[] }> {
    const params = new HttpParams().set('days', days.toString());
    return this.http.get<{ success: boolean; sales: DailySale[] }>(`${this.apiUrl}/daily-sales`, { params });
  }

  getTopProducts(limit: number = 5): Observable<{ success: boolean; products: TopProduct[] }> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<{ success: boolean; products: TopProduct[] }>(`${this.apiUrl}/top-products`, { params });
  }

  getRecentOrders(limit: number = 10): Observable<{ success: boolean; orders: any[] }> {
    const params = new HttpParams().set('limit', limit.toString());
    return this.http.get<{ success: boolean; orders: any[] }>(`${this.apiUrl}/recent-orders`, { params });
  }

  getLowStockAlerts(): Observable<{ success: boolean; products: any[] }> {
    return this.http.get<{ success: boolean; products: any[] }>(`${this.apiUrl}/low-stock-alerts`);
  }

  getSalesByCategory(days: number = 30): Observable<{ success: boolean; sales: any[] }> {
    const params = new HttpParams().set('days', days.toString());
    return this.http.get<{ success: boolean; sales: any[] }>(`${this.apiUrl}/sales-by-category`, { params });
  }

  // Auto-refresh statistics every 30 seconds
  getStatisticsAutoRefresh(intervalMs: number = 30000): Observable<{ success: boolean; statistics: Statistics }> {
    return interval(intervalMs).pipe(
      startWith(0),
      switchMap(() => this.getStatistics())
    );
  }

  // Auto-refresh daily sales every minute
  getDailySalesAutoRefresh(days: number = 7, intervalMs: number = 60000): Observable<{ success: boolean; sales: DailySale[] }> {
    return interval(intervalMs).pipe(
      startWith(0),
      switchMap(() => this.getDailySales(days))
    );
  }
}
