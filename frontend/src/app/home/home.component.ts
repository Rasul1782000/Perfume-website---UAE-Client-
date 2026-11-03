import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `<div><h1>Welcome to Perfume Website</h1><p>Home Page</p></div>`,
})
export class HomeComponent {}