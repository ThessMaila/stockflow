import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, FormArray, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { OrderService } from '../../services/order.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-create-order',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule, FormsModule],
  template: `
    <div class="container-fluid">
      <div class="row">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>Nouvelle Commande</h2>
            <button class="btn btn-secondary" routerLink="/orders">
              <i class="fas fa-arrow-left"></i> Retour
            </button>
          </div>

          <div *ngIf="errorMessage" class="alert alert-danger">{{ errorMessage }}</div>
          <div *ngIf="successMessage" class="alert alert-success">{{ successMessage }}</div>

          <div class="row">
            <div class="col-md-8">
              <div class="card mb-4">
                <div class="card-header">
                  <h5>Produits disponibles</h5>
                </div>
                <div class="card-body">
                  <div class="table-responsive">
                    <table class="table">
                      <thead>
                        <tr>
                          <th>Produit</th>
                          <th>Prix</th>
                          <th>Stock</th>
                          <th>Quantité</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr *ngFor="let product of products">
                          <td>{{ product.name }}</td>
                          <td>{{ product.price }} FCFA</td>
                          <td>
                            <span [class]="product.stock_quantity > 0 ? 'badge bg-success' : 'badge bg-danger'">
                              {{ product.stock_quantity }}
                            </span>
                          </td>
                          <td>
                            <input type="number" class="form-control form-control-sm" 
                                   [(ngModel)]="product.selectedQty" 
                                   [ngModelOptions]="{standalone: true}"
                                   min="1" [max]="product.stock_quantity" 
                                   style="width: 80px;">
                          </td>
                          <td>
                            <button class="btn btn-sm btn-primary" 
                                    (click)="addToCart(product)"
                                    [disabled]="!product.selectedQty || product.stock_quantity === 0">
                              Ajouter
                            </button>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            <div class="col-md-4">
              <div class="card">
                <div class="card-header">
                  <h5>Panier</h5>
                </div>
                <div class="card-body">
                  <div *ngIf="cart.length === 0" class="text-center text-muted">
                    Panier vide
                  </div>
                  <div *ngFor="let item of cart" class="d-flex justify-content-between align-items-center mb-2">
                    <div>
                      <strong>{{ item.product.name }}</strong><br>
                      <small>{{ item.quantity }} x {{ item.product.price }} FCFA</small>
                    </div>
                    <div>
                      <span class="me-2">{{ item.quantity * item.product.price }} FCFA</span>
                      <button class="btn btn-sm btn-danger" (click)="removeFromCart(item)">
                        <i class="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                  <hr *ngIf="cart.length > 0">
                  <div *ngIf="cart.length > 0" class="d-flex justify-content-between">
                    <strong>Total:</strong>
                    <strong>{{ getTotal() }} FCFA</strong>
                  </div>

                  <form [formGroup]="orderForm" (ngSubmit)="submitOrder()" *ngIf="cart.length > 0">
                    <hr>
                    <div class="mb-3">
                      <label class="form-label">Adresse de livraison</label>
                      <textarea class="form-control" formControlName="shipping_address" rows="3" required></textarea>
                    </div>
                    <div class="mb-3">
                      <label class="form-label">Notes (optionnel)</label>
                      <textarea class="form-control" formControlName="notes" rows="2"></textarea>
                    </div>
                    <button type="submit" class="btn btn-success w-100" [disabled]="orderForm.invalid || loading">
                      <span *ngIf="loading">Traitement...</span>
                      <span *ngIf="!loading">Passer la commande</span>
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class CreateOrderComponent implements OnInit {
  products: any[] = [];
  cart: any[] = [];
  orderForm: FormGroup;
  errorMessage = '';
  successMessage = '';
  loading = false;

  constructor(
    private productService: ProductService,
    private orderService: OrderService,
    private authService: AuthService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.orderForm = this.fb.group({
      shipping_address: ['', Validators.required],
      notes: ['']
    });
  }

  ngOnInit() {
    this.loadProducts();
    const user = this.authService.currentUser;
    if (user?.address) {
      this.orderForm.patchValue({ shipping_address: user.address });
    }
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (response) => {
        if (response.success && response.products) {
          this.products = (response.products.data || []).map(p => ({ ...p, selectedQty: 1 }));
        }
      },
      error: (err) => console.error('Erreur chargement produits', err)
    });
  }

  addToCart(product: any) {
    const existing = this.cart.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += product.selectedQty || 1;
    } else {
      this.cart.push({
        product: product,
        quantity: product.selectedQty || 1
      });
    }
    product.selectedQty = 1;
  }

  removeFromCart(item: any) {
    this.cart = this.cart.filter(i => i !== item);
  }

  getTotal(): number {
    return this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  submitOrder() {
    if (this.orderForm.valid && this.cart.length > 0) {
      this.loading = true;
      this.errorMessage = '';

      const orderData = {
        ...this.orderForm.value,
        items: this.cart.map(item => ({
          product_id: item.product.id,
          quantity: item.quantity,
          price: item.product.price
        }))
      };

      this.orderService.createOrder(orderData).subscribe({
        next: (response) => {
          this.successMessage = 'Commande créée avec succès !';
          this.cart = [];
          this.orderForm.reset();
          setTimeout(() => this.router.navigate(['/orders']), 2000);
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.message || 'Erreur lors de la création de la commande';
        }
      });
    }
  }
}
