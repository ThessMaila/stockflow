import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container-fluid">
      <div class="row">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>Gestion des Commandes</h2>
            <div>
              <button class="btn btn-success me-2" routerLink="/products" *ngIf="isClient">
                <i class="fas fa-plus"></i> Nouvelle commande
              </button>
              <button class="btn btn-primary" routerLink="/dashboard">
                <i class="fas fa-arrow-left"></i> Retour
              </button>
            </div>
          </div>

          <div class="card">
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-striped">
                  <thead>
                    <tr>
                      <th>N° Commande</th>
                      <th>Client</th>
                      <th>Date</th>
                      <th>Type Livraison</th>
                      <th>Total</th>
                      <th>Statut</th>
                      <th *ngIf="isVendeur">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let order of orders">
                      <td>{{ order.order_number }}</td>
                      <td>{{ order.user?.name }}</td>
                      <td>{{ order.created_at | date:'short' }}</td>
                      <td>
                        <span *ngIf="order.delivery_type === 'local'" class="badge bg-info">
                          <i class="fas fa-truck"></i> Livraison locale
                        </span>
                        <span *ngIf="order.delivery_type === 'international'" class="badge bg-warning">
                          <i class="fas fa-plane"></i> Expédition internationale
                          <br><small>{{ order.destination_country }}</small>
                        </span>
                      </td>
                      <td>{{ order.total }} FCFA</td>
                      <td>
                        <span [class]="getStatusClass(order.status)">
                          {{ getStatusLabel(order.status) }}
                        </span>
                      </td>
                      <td *ngIf="isVendeur">
                        <button class="btn btn-sm btn-success me-1" 
                                (click)="updateStatus(order, 'confirmed')"
                                *ngIf="order.status === 'pending'"
                                title="Confirmer">
                          <i class="fas fa-check"></i>
                        </button>
                        <button class="btn btn-sm btn-primary me-1" 
                                (click)="updateStatus(order, 'shipped')"
                                *ngIf="order.status === 'confirmed'"
                                [title]="order.delivery_type === 'international' ? 'Expédier' : 'Livrer'">
                          <i [class]="order.delivery_type === 'international' ? 'fas fa-plane' : 'fas fa-truck'"></i>
                        </button>
                        <button class="btn btn-sm btn-info me-1" 
                                (click)="updateStatus(order, 'delivered')"
                                *ngIf="order.status === 'shipped'"
                                title="Marquer comme livré/reçu">
                          <i class="fas fa-box-open"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" 
                                (click)="updateStatus(order, 'cancelled')"
                                *ngIf="order.status === 'pending'"
                                title="Annuler">
                          <i class="fas fa-times"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class OrdersComponent implements OnInit {
  orders: any[] = [];
  isClient = false;
  isVendeur = false;

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit() {
    this.isClient = this.authService.hasRole('client');
    this.isVendeur = this.authService.hasAnyRole(['admin', 'vendeur']);
    this.loadOrders();
  }

  loadOrders() {
    this.orderService.getOrders().subscribe({
      next: (response) => {
        if (response.success && response.orders) {
          this.orders = response.orders.data || [];
        }
      },
      error: (err) => {
        console.error('Erreur chargement commandes', err);
        if (err.status === 401) {
          this.authService.clearAuth();
          this.router.navigate(['/login']);
        }
      }
    });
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

  updateStatus(order: any, status: string) {
    if (confirm(`Changer le statut de la commande ${order.order_number} à "${this.getStatusLabel(status)}" ?`)) {
      this.orderService.updateStatus(order.id, status).subscribe({
        next: (response) => {
          if (response.success) {
            order.status = status;
          }
        },
        error: (err) => {
          alert('Erreur lors de la mise à jour du statut');
          console.error(err);
        }
      });
    }
  }
}
