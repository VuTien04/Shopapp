import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderResponse } from './order.model';
import { OrderService } from './order.service';

@Component({
  selector: 'app-order-status',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <p class="task">SP1-US13</p>
      <h2>Xem trang thai don hang</h2>

      <div class="toolbar">
        <label>
          Ma don hang
          <input type="number" min="1" [(ngModel)]="orderId" (keyup.enter)="search()">
        </label>
        <button type="button" (click)="search()">Tra cuu</button>
      </div>

      <p class="message error" *ngIf="errorMessage">{{ errorMessage }}</p>

      <article class="detail" *ngIf="order">
        <div><strong>Ma don:</strong> #{{ order.id }}</div>
        <div><strong>Trang thai:</strong> <span class="status" [class]="order.status">{{ order.status }}</span></div>
        <div><strong>Khach hang:</strong> {{ order.customerName }}</div>
        <div><strong>So dien thoai:</strong> {{ order.phone }}</div>
        <div><strong>Dia chi:</strong> {{ order.shippingAddress }}</div>

        <h3>San pham</h3>
        <div class="line-item" *ngFor="let item of order.items">
          <span>{{ item.productName }} x {{ item.quantity }}</span>
          <strong>{{ item.lineTotal | number }} VND</strong>
        </div>
        <div class="total">
          <span>Tong tien</span>
          <strong>{{ order.totalAmount | number }} VND</strong>
        </div>
      </article>
    </section>
  `,
  styles: [`
    .panel {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 18px;
    }

    .task {
      margin: 0 0 4px;
      color: var(--accent);
      font-size: 12px;
      font-weight: 800;
    }

    h2 {
      margin: 0 0 14px;
      font-size: 21px;
    }

    .toolbar {
      display: flex;
      gap: 10px;
      align-items: end;
      flex-wrap: wrap;
    }

    .toolbar label {
      min-width: 240px;
    }

    .detail {
      display: grid;
      gap: 12px;
      margin-top: 18px;
    }

    .status {
      display: inline-flex;
      min-height: 26px;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 800;
      background: #eef4ff;
      color: #3538cd;
    }

    .DELIVERED {
      background: #ecfdf3;
      color: var(--ok);
    }

    .CANCELLED {
      background: #fef3f2;
      color: var(--danger);
    }

    .SHIPPING {
      background: #fff7ed;
      color: var(--warn);
    }

    .line-item,
    .total {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      padding: 10px 0;
      border-bottom: 1px solid var(--line);
    }

    .total {
      border-bottom: 0;
      font-size: 20px;
      font-weight: 800;
    }

    .message {
      margin: 14px 0 0;
      padding: 12px;
      border-radius: 6px;
    }

    .error {
      background: #fef3f2;
      color: var(--danger);
    }
  `]
})
export class OrderStatusComponent {
  orderId: number | null = null;
  order: OrderResponse | null = null;
  errorMessage = '';

  constructor(private readonly orderService: OrderService) {
  }

  search(): void {
    if (!this.orderId) {
      this.errorMessage = 'Vui long nhap ma don hang';
      this.order = null;
      return;
    }

    this.orderService.getOrder(this.orderId).subscribe({
      next: (order) => {
        this.order = order;
        this.errorMessage = '';
      },
      error: (error) => {
        this.order = null;
        this.errorMessage = error.error?.message || 'Khong tim thay don hang';
      }
    });
  }
}
