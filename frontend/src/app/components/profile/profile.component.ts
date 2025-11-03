import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  template: `<div class="container mt-5"><h2>Profil</h2></div>`
})
export class ProfileComponent {}
