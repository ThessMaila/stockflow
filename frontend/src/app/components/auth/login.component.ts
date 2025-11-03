import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container mt-5">
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card shadow">
            <div class="card-body p-5">
              <h2 class="text-center mb-4">StockFlow</h2>
              <h5 class="text-center text-muted mb-4">Connexion</h5>
              
              <div *ngIf="error" class="alert alert-danger">{{ error }}</div>
              
              <form (ngSubmit)="login()">
                <div class="mb-3">
                  <label class="form-label">Email</label>
                  <input type="email" class="form-control" [(ngModel)]="email" name="email" required>
                </div>
                
                <div class="mb-3">
                  <label class="form-label">Mot de passe</label>
                  <input type="password" class="form-control" [(ngModel)]="password" name="password" required>
                </div>
                
                <button type="submit" class="btn btn-primary w-100" [disabled]="loading">
                  <span *ngIf="loading">Connexion...</span>
                  <span *ngIf="!loading">Se connecter</span>
                </button>
              </form>
              
              <div class="text-center mt-3">
                <p>Nouveau client ? <a routerLink="/register" class="btn btn-link">Créer un compte</a></p>
              </div>
              
              <hr class="my-4">
              
              <div class="text-center">
                <p class="mb-2"><strong>Comptes de test :</strong></p>
                <small class="d-block">Admin: admin&#64;stockflow.com / admin123</small>
                <small class="d-block">Vendeur: vendeur&#64;stockflow.com / vendeur123</small>
                <small class="d-block">Client: client&#64;stockflow.com / client123</small>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  error = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  login() {
    this.loading = true;
    this.error = '';
    
    this.authService.login(this.email, this.password).subscribe({
      next: (response) => {
        if (response.success) {
          this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => {
        this.error = 'Email ou mot de passe incorrect';
        this.loading = false;
      }
    });
  }
}
