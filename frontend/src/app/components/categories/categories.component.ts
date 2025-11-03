import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="container mt-5"><h2>Categories</h2></div>`
})
export class CategoriesComponent {}
