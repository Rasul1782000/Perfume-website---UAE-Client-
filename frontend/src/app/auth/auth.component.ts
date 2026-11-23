import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule],
  template: `<div><h1>Auth Page</h1><p>Authentication interface</p></div>`,
})
export class AuthComponent {}