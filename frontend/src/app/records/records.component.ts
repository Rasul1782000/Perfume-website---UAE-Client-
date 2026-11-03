import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-records',
  standalone: true,
  imports: [CommonModule],
  template: `<div><h1>Records Page</h1><p>Medical records interface</p></div>`,
})
export class RecordsComponent {}