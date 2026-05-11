import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { OrderService } from './order.service';
import { CreateOrderRequest } from './order.model';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="layout">
      <form class="panel" [formGroup]="form" (ngSubmit)="submit()">
        <div class="section-head">
          <div>
            <p class="task">SP1-US12</p>
            <h2>Checkout</h2>
          </div>
          <button type="button" class="secondary" (click)="addItem()">Them san pham</button>
        </div>

        <div class="form-grid">
          <label>
            Ten khach hang
            <input formControlName="customerName" placeholder="Nguyen Van A">
          </label>
          <label>
            So dien thoai
            <input formControlName="phone" placeholder="0901234567">
          </label>
          <label class="full">
            Dia chi giao hang
            <input formControlName="shippingAddress" placeholder="Quan 1, TP HCM">
          </label>
          <label class="full">
            Ghi chu
            <textarea formControlName="note" rows="3"></textarea>
          </label>
        </div>

        <div formArrayName="items" class="items">
          <div class="item-row" *ngFor="let item of items.controls; let index = index" [formGroupName]="index">
            <label>Ma SP<input type="number" formControlName="productId"></label>
            <label>Ten SP<input formControlName="productName"></label>
            <label>So luong<input type="number" min="1" formControlName="quantity"></label>
            <label>Don gia<input type="number" min="1" formControlName="unitPrice"></label>
            <button type="button" class="danger" (click)="removeItem(index)" [disabled]="items.length === 1">Xoa</button>
          </div>
        </div>

        <div class="actions">
          <button type="submit" [disabled]="form.invalid || loading">{{ loading ? 'Dang tao...' : 'Tao don hang' }}</button>
          <button type="button" class="secondary" (click)="reset()">Lam moi</button>
        </div>

        <p class="message ok" *ngIf="successMessage">{{ successMessage }}</p>
        <p class="message error" *ngIf="errorMessage">{{ errorMessage }}</p>
      </form>

      <aside class="panel">
        <h2>Tam tinh</h2>
        <div class="summary-line" *ngFor="let item of items.value">
          <span>{{ item.productName || 'San pham' }}</span>
          <strong>{{ item.quantity * item.unitPrice | number }} VND</strong>
        </div>
        <div class="summary-line total">
          <span>Tong tien</span>
          <strong>{{ totalAmount | number }} VND</strong>
        </div>
      </aside>
    </section>
  `,
  styles: [`
    .layout {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(320px, .9fr);
      gap: 18px;
      align-items: start;
    }

    .panel {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 8px;
      padding: 18px;
    }

    .section-head {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      align-items: center;
      margin-bottom: 14px;
    }

    .task {
      margin: 0 0 4px;
      color: var(--accent);
      font-size: 12px;
      font-weight: 800;
    }

    h2 {
      margin: 0;
      font-size: 21px;
    }

    .form-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }

    .full {
      grid-column: 1 / -1;
    }

    .items {
      display: grid;
      gap: 10px;
      margin-top: 16px;
    }

    .item-row {
      display: grid;
      grid-template-columns: 90px minmax(160px, 1fr) 90px 120px 72px;
      gap: 10px;
      align-items: end;
      padding: 12px;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: #fbfcfd;
    }

    .actions {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-top: 16px;
    }

    .summary-line {
      display: flex;
      justify-content: space-between;
      gap: 16px;
      border-bottom: 1px solid var(--line);
      padding: 10px 0;
    }

    .summary-line.total {
      border-bottom: 0;
      font-size: 20px;
      font-weight: 800;
    }

    .message {
      margin: 14px 0 0;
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

    @media (max-width: 900px) {
      .layout,
      .form-grid,
      .item-row {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class CheckoutComponent {
  loading = false;
  successMessage = '';
  errorMessage = '';

  readonly form = this.fb.nonNullable.group({
    customerName: ['', Validators.required],
    phone: ['', Validators.required],
    shippingAddress: ['', Validators.required],
    note: [''],
    items: this.fb.array([this.createItemGroup()])
  });

  constructor(
    private readonly fb: FormBuilder,
    private readonly orderService: OrderService
  ) {
  }

  get items(): FormArray {
    return this.form.controls.items;
  }

  get totalAmount(): number {
    return this.items.value.reduce((sum: number, item: any) => {
      return sum + Number(item.quantity || 0) * Number(item.unitPrice || 0);
    }, 0);
  }

  addItem(): void {
    this.items.push(this.createItemGroup());
  }

  removeItem(index: number): void {
    if (this.items.length > 1) {
      this.items.removeAt(index);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading = true;
    this.successMessage = '';
    this.errorMessage = '';
    this.orderService.createOrder(this.form.getRawValue() as CreateOrderRequest).subscribe({
      next: (order) => {
        this.successMessage = `Da tao don hang #${order.id}. Trang thai hien tai: ${order.status}`;
        this.loading = false;
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Khong tao duoc don hang';
        this.loading = false;
      }
    });
  }

  reset(): void {
    this.form.reset();
    this.items.clear();
    this.addItem();
    this.successMessage = '';
    this.errorMessage = '';
  }

  private createItemGroup() {
    return this.fb.nonNullable.group({
      productId: [null as number | null],
      productName: ['', Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [0, [Validators.required, Validators.min(1)]]
    });
  }
}
