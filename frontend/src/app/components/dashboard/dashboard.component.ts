import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { DashboardService } from '../../services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container-fluid">
      <div class="row">
        <!-- Sidebar -->
        <nav class="col-md-2 d-md-block bg-dark sidebar">
          <div class="position-sticky pt-3">
            <h4 class="text-white px-3 mb-4">StockFlow</h4>
            <ul class="nav flex-column">
              <li class="nav-item">
                <a class="nav-link active" routerLink="/dashboard">
                  <i class="fas fa-chart-line"></i> Dashboard
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/products">
                  <i class="fas fa-box"></i> Produits
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" routerLink="/orders">
                  <i class="fas fa-shopping-cart"></i> Commandes
                </a>
              </li>
              <li class="nav-item" *ngIf="isAdmin">
                <a class="nav-link" routerLink="/categories">
                  <i class="fas fa-tags"></i> Categories
                </a>
              </li>
              <li class="nav-item">
                <a class="nav-link" (click)="logout()" style="cursor: pointer;">
                  <i class="fas fa-sign-out-alt"></i> Deconnexion
                </a>
              </li>
            </ul>
          </div>
        </nav>

        <!-- Main content -->
        <main class="col-md-10 ms-sm-auto px-md-4">
          <div class="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
            <h1 class="h2">Tableau de bord</h1>
            <div class="text-muted">
              Bienvenue, {{ userName }}
            </div>
          </div>

          <!-- Statistics Cards -->
          <div class="row mb-4">
            <div class="col-md-3">
              <div class="card bg-primary text-white stats-card">
                <div class="card-body">
                  <h3>{{ stats.total_orders }}</h3>
                  <p>Commandes</p>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="card bg-success text-white stats-card">
                <div class="card-body">
                  <h3>{{ stats.total_products }}</h3>
                  <p>Produits</p>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="card bg-warning text-white stats-card">
                <div class="card-body">
                  <h3>{{ stats.low_stock_products }}</h3>
                  <p>Stock faible</p>
                </div>
              </div>
            </div>
            <div class="col-md-3">
              <div class="card bg-info text-white stats-card">
                <div class="card-body">
                  <h3>{{ stats.pending_orders }}</h3>
                  <p>En attente</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Daily Sales - Only for vendors/admin -->
          <div class="row" *ngIf="isVendeur">
            <div class="col-md-12">
              <div class="card">
                <div class="card-header">
                  <h5 class="mb-0">📊 Ventes journalières</h5>
                </div>
                <div class="card-body">
                  <div class="table-responsive">
                    <table class="table table-hover">
                      <thead>
                        <tr>
                          <th>Date</th>
                          <th>N° Commande</th>
                          <th>Client</th>
                          <th>Produits</th>
                          <th>Montant</th>
                          <th>Statut</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr *ngFor="let sale of dailySales">
                          <td>{{ sale.created_at | date:'short' }}</td>
                          <td>{{ sale.order_number }}</td>
                          <td>{{ sale.user?.name }}</td>
                          <td>{{ sale.items?.length }} article(s)</td>
                          <td><strong>{{ sale.total }} FCFA</strong></td>
                          <td>
                            <span [class]="getStatusClass(sale.status)">
                              {{ getStatusLabel(sale.status) }}
                            </span>
                          </td>
                        </tr>
                        <tr *ngIf="dailySales.length === 0">
                          <td colspan="6" class="text-center text-muted">
                            Aucune vente aujourd'hui
                          </td>
                        </tr>
                      </tbody>
                      <tfoot *ngIf="dailySales.length > 0">
                        <tr class="table-info">
                          <td colspan="4" class="text-end"><strong>Total du jour:</strong></td>
                          <td colspan="2"><strong>{{ getDailyTotal() }} FCFA</strong></td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  userName = '';
  isAdmin = false;
  isVendeur = false;
  dailySales: any[] = [];
  stats = {
    total_orders: 0,
    total_products: 0,
    low_stock_products: 0,
    pending_orders: 0
  };

  constructor(
    private authService: AuthService,
    private dashboardService: DashboardService,
    private router: Router
  ) {}

  ngOnInit() {
    const user = this.authService.currentUser;
    this.userName = user?.name || 'Utilisateur';
    this.isAdmin = this.authService.hasRole('admin');
    this.isVendeur = this.authService.hasAnyRole(['admin', 'vendeur']);
    
    this.loadStatistics();
    if (this.isVendeur) {
      this.loadDailySales();
    }
  }

  loadStatistics() {
    this.dashboardService.getStatistics().subscribe({
      next: (response) => {
        if (response.success) {
          this.stats = response.statistics;
        }
      },
      error: (err) => console.error('Erreur chargement stats', err)
    });
  }

  logout() {
    this.authService.logout().subscribe({
      next: () => {
        this.router.navigate(['/login']);
      }
    });
  }

  loadDailySales() {
    // Charger les commandes récentes (du jour)
    this.dashboardService.getRecentOrders(50).subscribe({
      next: (response) => {
        if (response.success && response.orders) {
          // Filtrer uniquement les commandes d'aujourd'hui
          const today = new Date().toDateString();
          this.dailySales = response.orders.filter((order: any) => {
            const orderDate = new Date(order.created_at).toDateString();
            return orderDate === today;
          });
        }
      },
      error: (err) => console.error('Erreur chargement ventes', err)
    });
  }

  getDailyTotal(): number {
    return this.dailySales.reduce((sum, sale) => sum + parseFloat(sale.total), 0);
  }

  getStatusClass(status: string): string {
    const classes: any = {
      'pending': 'badge bg-warning',
      'confirmed': 'badge bg-info',
      'shipped': 'badge bg-primary',
      'delivered': 'badge bg-success',
      'cancelled': 'badge bg-danger'
    };
    return classes[status] || 'badge bg-secondary';
  }

  getStatusLabel(status: string): string {
    const labels: any = {
      'pending': 'En attente',
      'confirmed': 'Confirmée',
      'shipped': 'Expédiée',
      'delivered': 'Livrée',
      'cancelled': 'Annulée'
    };
    return labels[status] || status;
  }
}
