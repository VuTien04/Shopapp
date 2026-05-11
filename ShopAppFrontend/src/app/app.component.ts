import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
    <main class="shell">
      <header class="page-header">
        <div>
          <p class="eyebrow">Order + Admin</p>
          <h1>ShopApp</h1>
        </div>
        <nav class="nav">
          <a class="button secondary" routerLink="/checkout">Checkout</a>
          <a class="button secondary" routerLink="/orders">Order</a>
          <a class="button secondary" routerLink="/admin/orders">Admin Order</a>
        </nav>
      </header>

      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
    .shell {
      width: min(1180px, calc(100% - 32px));
      margin: 0 auto;
      padding: 28px 0 48px;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      gap: 16px;
      margin-bottom: 22px;
    }

    .eyebrow {
      margin: 0 0 6px;
      color: var(--accent);
      font-size: 13px;
      font-weight: 700;
      text-transform: uppercase;
    }

    h1 {
      margin: 0;
      font-size: 30px;
      letter-spacing: 0;
    }

    .nav {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    @media (max-width: 760px) {
      .page-header {
        display: grid;
      }
    }
  `]
})
export class AppComponent {
}
