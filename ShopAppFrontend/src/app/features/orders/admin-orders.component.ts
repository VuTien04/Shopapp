import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { OrderResponse, OrderStatus } from './order.model';
import { OrderService } from './order.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <section class="panel">
      <p class="task">SP1-AD04</p>
      <h2>Danh sach don hang</h2>

      <div class="toolbar">
        <label>
          Loc trang thai
          <select [(ngModel)]="selectedStatus" (change)="loadOrders()">
            <option [ngValue]="undefined">Tat ca</option>
            <option *ngFor="let status of statuses" [ngValue]="status">{{ status }}</option>
          </select>
        </label>
        <button type="button" (click)="loadOrders()">Tai lai</button>
      </div>

      <p class="message ok" *ngIf="successMessage">{{ successMessage }}</p>
      <p class="message error" *ngIf="errorMessage">{{ errorMessage }}</p>

      <div class="table-wrap">
        <table>
          <thead>
          <tr>
            <th>Ma don</th>
            <th>Khach hang</th>
            <th>San pham</th>
            <th>Tong tien</th>
            <th>Trang thai</th>
            <th>Thao tac</th>
          </tr>
          </thead>
          <tbody>
          <tr *ngIf="orders.length === 0">
            <td colspan="6">Chua co don hang</td>
          </tr>
          <tr *ngFor="let order of orders">
            <td>#{{ order.id }}</td>
            <td>{{ order.customerName }}<br><span>{{ order.phone }}</span></td>
            <td>
              <ng-container *ngFor="let item of order.items">
                {{ item.productName }} x {{ item.quantity }}<br>
              </ng-container>
            </td>
            <td><strong>{{ order.totalAmount | number }} VND</strong></td>
            <td><span class="status" [class]="order.status">{{ order.status }}</span></td>
            <td>
              <div class="actions">
                <select [(ngModel)]="order.status">
                  <option *ngFor="let status of statuses" [ngValue]="status">{{ status }}</option>
                </select>
                <button type="button" (click)="updateStatus(order)">Luu</button>
              </div>
            </td>
          </tr>
          </tbody>
        </table>
      </div>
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

    .toolbar,
    .actions {
      display: flex;
      gap: 10px;
      align-items: end;
      flex-wrap: wrap;
    }

    .toolbar {
      margin-bottom: 14px;
    }

    .toolbar label {
      min-width: 220px;
    }

    .table-wrap {
      overflow-x: auto;
    }

    table {
      width: 100%;
      min-width: 780px;
      border-collapse: collapse;
    }

    th,
    td {
      border-bottom: 1px solid var(--line);
      padding: 11px 10px;
      text-align: left;
      vertical-align: top;
    }

    th {
      color: #3b4654;
      font-size: 13px;
      background: #f8fafc;
    }

    td span {
      color: var(--muted);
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

    .message {
      margin: 14px 0;
      padding: 12px;
      border-radius: 6px;
    }

    .ok {
      background: #ecfdf3;
      color: var(--ok);
    }

    .error {
      background: #fef3f2;
      color: var(--danger);
    }
  `]
})
export class AdminOrdersComponent implements OnInit {
  readonly statuses: OrderStatus[] = ['PENDING', 'CONFIRMED', 'SHIPPING', 'DELIVERED', 'CANCELLED'];
  selectedStatus?: OrderStatus;
  orders: OrderResponse[] = [];
  successMessage = '';
  errorMessage = '';

  constructor(private readonly orderService: OrderService) {
  }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getAdminOrders(this.selectedStatus).subscribe({
      next: (orders) => {
        this.orders = orders;
        this.errorMessage = '';
      },
      error: (error) => {
        this.orders = [];
        this.errorMessage = error.error?.message || 'Khong tai duoc danh sach don hang';
      }
    });
  }

  updateStatus(order: OrderResponse): void {
    this.orderService.updateStatus(order.id, order.status).subscribe({
      next: (updatedOrder) => {
        this.successMessage = `Da cap nhat don #${updatedOrder.id} thanh ${updatedOrder.status}`;
        this.errorMessage = '';
        this.loadOrders();
      },
      error: (error) => {
        this.successMessage = '';
        this.errorMessage = error.error?.message || 'Khong cap nhat duoc trang thai';
      }
    });
  }
}
