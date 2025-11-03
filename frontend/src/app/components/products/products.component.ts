import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { AuthService } from '../../services/auth.service';
import { OrderService } from '../../services/order.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, FormsModule],
  template: `
    <div class="container-fluid">
      <div class="row">
        <div class="col-12">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h2>Gestion des Produits</h2>
            <div>
              <button class="btn btn-success me-2" (click)="showAddProductForm()" *ngIf="canManageProducts">
                <i class="fas fa-plus"></i> Nouveau produit
              </button>
              <button class="btn btn-primary" routerLink="/dashboard">
                <i class="fas fa-arrow-left"></i> Retour
              </button>
            </div>
          </div>

          <!-- Formulaire ajout/modification produit -->
          <div class="card mb-4" *ngIf="showForm && canManageProducts">
            <div class="card-header">
              <h5>{{ editingProduct ? 'Modifier' : 'Nouveau' }} Produit</h5>
            </div>
            <div class="card-body">
              <form [formGroup]="productForm" (ngSubmit)="saveProduct()">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Nom du produit</label>
                    <input type="text" class="form-control" formControlName="name">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">SKU</label>
                    <input type="text" class="form-control" formControlName="sku">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Catégorie</label>
                    <select class="form-control" formControlName="category_id">
                      <option value="">Sélectionner...</option>
                      <option *ngFor="let cat of categories" [value]="cat.id">{{ cat.name }}</option>
                    </select>
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Prix (FCFA)</label>
                    <input type="number" step="0.01" class="form-control" formControlName="price">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Prix d'achat (FCFA)</label>
                    <input type="number" step="0.01" class="form-control" formControlName="cost_price">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Quantité en stock</label>
                    <input type="number" class="form-control" formControlName="stock_quantity">
                  </div>
                  <div class="col-md-6 mb-3">
                    <label class="form-label">Stock minimum</label>
                    <input type="number" class="form-control" formControlName="min_stock_level">
                  </div>
                  <div class="col-md-12 mb-3">
                    <label class="form-label">Description</label>
                    <textarea class="form-control" formControlName="description" rows="3"></textarea>
                  </div>
                </div>
                <div class="d-flex justify-content-end">
                  <button type="button" class="btn btn-secondary me-2" (click)="cancelForm()">Annuler</button>
                  <button type="submit" class="btn btn-primary" [disabled]="productForm.invalid">
                    {{ editingProduct ? 'Modifier' : 'Créer' }}
                  </button>
                </div>
              </form>
            </div>
          </div>

          <!-- Panier pour clients -->
          <div class="card mb-4" *ngIf="isClient && cart.length > 0">
            <div class="card-header bg-success text-white">
              <h5><i class="fas fa-shopping-cart"></i> Mon Panier ({{ cart.length }} article(s))</h5>
            </div>
            <div class="card-body">
              <div class="table-responsive">
                <table class="table">
                  <thead>
                    <tr>
                      <th>Produit</th>
                      <th>Prix unitaire</th>
                      <th>Quantité</th>
                      <th>Sous-total</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let item of cart">
                      <td>{{ item.product.name }}</td>
                      <td>{{ item.product.price }} FCFA</td>
                      <td>{{ item.quantity }}</td>
                      <td>{{ item.product.price * item.quantity }} FCFA</td>
                      <td>
                        <button class="btn btn-sm btn-danger" (click)="removeFromCart(item)">
                          <i class="fas fa-trash"></i>
                        </button>
                      </td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <td colspan="3" class="text-end"><strong>Total:</strong></td>
                      <td colspan="2"><strong>{{ getCartTotal() }} FCFA</strong></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <!-- Choix du type de livraison -->
              <div class="mb-3">
                <label class="form-label"><strong>Type de livraison :</strong></label>
                <div class="form-check">
                  <input class="form-check-input" type="radio" name="deliveryType" id="deliveryLocal" 
                         [(ngModel)]="deliveryType" value="local" checked>
                  <label class="form-check-label" for="deliveryLocal">
                    <i class="fas fa-truck"></i> Livraison locale (Burkina Faso) - 5 000 FCFA
                  </label>
                </div>
                <div class="form-check">
                  <input class="form-check-input" type="radio" name="deliveryType" id="deliveryInternational" 
                         [(ngModel)]="deliveryType" value="international">
                  <label class="form-check-label" for="deliveryInternational">
                    <i class="fas fa-plane"></i> Expédition internationale (Hors du pays) - 50 000 FCFA
                  </label>
                </div>
              </div>

              <!-- Pays de destination si international -->
              <div class="mb-3" *ngIf="deliveryType === 'international'">
                <label class="form-label"><strong>Pays de destination :</strong></label>
                <input type="text" class="form-control" [(ngModel)]="destinationCountry" 
                       placeholder="Ex: France, Côte d'Ivoire, Mali..." required>
              </div>

              <div class="d-flex justify-content-end">
                <button class="btn btn-secondary me-2" (click)="clearCart()">Vider le panier</button>
                <button class="btn btn-success" (click)="proceedToCheckout()">
                  <i class="fas fa-check"></i> Valider la commande
                </button>
              </div>
            </div>
          </div>

          <div class="card">
            <div class="card-body">
              <div class="table-responsive">
                <table class="table table-striped">
                  <thead>
                    <tr>
                      <th>SKU</th>
                      <th>Nom</th>
                      <th>Catégorie</th>
                      <th>Prix</th>
                      <th>Stock</th>
                      <th>Statut</th>
                      <th *ngIf="isClient">Quantité</th>
                      <th *ngIf="isClient">Action</th>
                      <th *ngIf="canManageProducts">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr *ngFor="let product of products">
                      <td>{{ product.sku }}</td>
                      <td>{{ product.name }}</td>
                      <td>{{ product.category?.name }}</td>
                      <td>{{ product.price }} FCFA</td>
                      <td>
                        <span [class]="product.stock_quantity < product.min_stock_level ? 'badge bg-danger' : 'badge bg-success'">
                          {{ product.stock_quantity }}
                        </span>
                      </td>
                      <td>
                        <span [class]="product.stock_quantity > 0 ? 'badge bg-success' : 'badge bg-danger'">
                          {{ product.stock_quantity > 0 ? 'Disponible' : 'Rupture' }}
                        </span>
                      </td>
                      <td *ngIf="isClient">
                        <input type="number" class="form-control form-control-sm" 
                               [(ngModel)]="product.orderQty" 
                               min="1" [max]="product.stock_quantity" 
                               style="width: 80px;"
                               [disabled]="product.stock_quantity === 0">
                      </td>
                      <td *ngIf="isClient">
                        <button class="btn btn-sm btn-primary" 
                                (click)="addToCart(product)"
                                [disabled]="!product.orderQty || product.stock_quantity === 0">
                          <i class="fas fa-shopping-cart"></i> Commander
                        </button>
                      </td>
                      <td *ngIf="canManageProducts">
                        <button class="btn btn-sm btn-warning me-1" (click)="editProduct(product)" title="Modifier">
                          <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn btn-sm btn-danger" (click)="deleteProduct(product)" title="Supprimer">
                          <i class="fas fa-trash"></i>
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
export class ProductsComponent implements OnInit {
  products: any[] = [];
  categories: any[] = [];
  productForm: FormGroup;
  showForm = false;
  editingProduct: any = null;
  canManageProducts = false;
  isClient = false;
  cart: any[] = [];

  constructor(
    private productService: ProductService,
    private categoryService: CategoryService,
    private authService: AuthService,
    private orderService: OrderService,
    private fb: FormBuilder,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      sku: ['', Validators.required],
      category_id: ['', Validators.required],
      description: [''],
      price: ['', [Validators.required, Validators.min(0)]],
      cost_price: ['', Validators.min(0)],
      stock_quantity: ['', [Validators.required, Validators.min(0)]],
      min_stock_level: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {
    this.canManageProducts = this.authService.hasAnyRole(['admin', 'vendeur']);
    this.isClient = this.authService.hasRole('client');
    this.loadProducts();
    this.loadCategories();
    this.loadCart();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (response) => {
        if (response.success && response.products) {
          this.products = (response.products.data || []).map(p => ({ ...p, orderQty: 1 }));
        }
      },
      error: (err) => {
        console.error('Erreur chargement produits', err);
        if (err.status === 401) {
          this.authService.clearAuth();
          this.router.navigate(['/login']);
        }
      }
    });
  }

  loadCategories() {
    this.categoryService.getCategories().subscribe({
      next: (response) => {
        if (response.success && response.categories) {
          this.categories = response.categories;
        }
      },
      error: (err) => console.error('Erreur chargement catégories', err)
    });
  }

  showAddProductForm() {
    this.editingProduct = null;
    this.productForm.reset();
    this.showForm = true;
  }

  editProduct(product: any) {
    this.editingProduct = product;
    this.productForm.patchValue(product);
    this.showForm = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  cancelForm() {
    this.showForm = false;
    this.editingProduct = null;
    this.productForm.reset();
  }

  saveProduct() {
    if (this.productForm.valid) {
      const formData = new FormData();
      Object.keys(this.productForm.value).forEach(key => {
        if (this.productForm.value[key] !== null && this.productForm.value[key] !== '') {
          formData.append(key, this.productForm.value[key]);
        }
      });

      const request = this.editingProduct
        ? this.productService.updateProduct(this.editingProduct.id, formData)
        : this.productService.createProduct(formData);

      request.subscribe({
        next: (response) => {
          if (response.success) {
            alert(this.editingProduct ? 'Produit modifié !' : 'Produit créé !');
            this.cancelForm();
            this.loadProducts();
          }
        },
        error: (err) => {
          alert('Erreur : ' + (err.error?.message || 'Impossible de sauvegarder le produit'));
        }
      });
    }
  }

  deleteProduct(product: any) {
    if (confirm(`Supprimer le produit "${product.name}" ?`)) {
      this.productService.deleteProduct(product.id).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Produit supprimé !');
            this.loadProducts();
          }
        },
        error: (err) => {
          alert('Erreur lors de la suppression');
        }
      });
    }
  }

  // Méthodes pour le panier client
  loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.cart = JSON.parse(savedCart);
    }
  }

  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }

  addToCart(product: any) {
    if (!product.orderQty || product.orderQty < 1) {
      alert('Veuillez saisir une quantité valide');
      return;
    }

    const existing = this.cart.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity += product.orderQty;
    } else {
      this.cart.push({
        product: { ...product },
        quantity: product.orderQty
      });
    }
    
    this.saveCart();
    product.orderQty = 1;
    alert('Produit ajouté au panier !');
  }

  removeFromCart(item: any) {
    this.cart = this.cart.filter(i => i !== item);
    this.saveCart();
  }

  clearCart() {
    if (confirm('Vider le panier ?')) {
      this.cart = [];
      this.saveCart();
    }
  }

  deliveryType: string = 'local';
  destinationCountry: string = '';

  getCartTotal(): number {
    return this.cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  getDeliveryFee(): number {
    return this.deliveryType === 'international' ? 50000 : 5000;
  }

  getGrandTotal(): number {
    return this.getCartTotal() + this.getDeliveryFee();
  }

  proceedToCheckout() {
    if (this.cart.length === 0) {
      alert('Votre panier est vide');
      return;
    }

    // Vérifier le pays de destination si international
    if (this.deliveryType === 'international' && !this.destinationCountry.trim()) {
      alert('Veuillez indiquer le pays de destination pour l\'expédition internationale');
      return;
    }

    const user = this.authService.currentUser;
    const deliveryLabel = this.deliveryType === 'international' 
      ? `Expédition internationale vers ${this.destinationCountry}` 
      : 'Livraison locale (Burkina Faso)';
    
    const orderData = {
      delivery_type: this.deliveryType,
      destination_country: this.deliveryType === 'international' ? this.destinationCountry : 'Burkina Faso',
      shipping_address: user?.address || '',
      notes: '',
      items: this.cart.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity,
        price: item.product.price
      }))
    };

    const confirmMessage = `Confirmer la commande :\n\n` +
      `Articles: ${this.cart.length}\n` +
      `Sous-total: ${this.getCartTotal()} FCFA\n` +
      `${deliveryLabel}: ${this.getDeliveryFee()} FCFA\n` +
      `Total: ${this.getGrandTotal()} FCFA`;

    if (confirm(confirmMessage)) {
      this.orderService.createOrder(orderData).subscribe({
        next: (response) => {
          if (response.success) {
            alert('Commande créée avec succès ! En attente de validation du vendeur.');
            this.cart = [];
            this.saveCart();
            this.router.navigate(['/orders']);
          }
        },
        error: (err) => {
          alert('Erreur : ' + (err.error?.message || 'Impossible de créer la commande'));
        }
      });
    }
  }
}
