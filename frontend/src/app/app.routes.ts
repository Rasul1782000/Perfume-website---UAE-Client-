import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AuthComponent } from './auth/auth.component';
import { RecordsComponent } from './records/records.component';

export const appRoutes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'auth', component: AuthComponent },
  { path: 'records', component: RecordsComponent },
  { path: '**', redirectTo: '' },
];