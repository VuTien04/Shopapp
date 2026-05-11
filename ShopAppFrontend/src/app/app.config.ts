import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter, Routes } from '@angular/router';
import { CheckoutComponent } from './features/orders/checkout.component';
import { OrderStatusComponent } from './features/orders/order-status.component';
import { AdminOrdersComponent } from './features/orders/admin-orders.component';

const routes: Routes = [
  { path: '', redirectTo: 'checkout', pathMatch: 'full' },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'orders', component: OrderStatusComponent },
  { path: 'admin/orders', component: AdminOrdersComponent },
  { path: '**', redirectTo: 'checkout' }
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient()
  ]
};
