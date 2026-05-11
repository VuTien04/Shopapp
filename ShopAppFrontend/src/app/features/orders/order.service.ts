import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import {
  CreateOrderRequest,
  OrderResponse,
  OrderStatus,
  OrderStatusResponse
} from './order.model';

@Injectable({ providedIn: 'root' })
export class OrderService {
  private readonly orderApi = '/api/orders';
  private readonly adminOrderApi = '/api/admin/orders';

  constructor(private readonly http: HttpClient) {
  }

  createOrder(request: CreateOrderRequest): Observable<OrderResponse> {
    return this.http.post<OrderResponse>(this.orderApi, request);
  }

  getOrder(id: number): Observable<OrderResponse> {
    return this.http.get<OrderResponse>(`${this.orderApi}/${id}`);
  }

  getOrderStatus(id: number): Observable<OrderStatusResponse> {
    return this.http.get<OrderStatusResponse>(`${this.orderApi}/${id}/status`);
  }

  getAdminOrders(status?: OrderStatus): Observable<OrderResponse[]> {
    const options = status ? { params: new HttpParams().set('status', status) } : {};
    return this.http.get<OrderResponse[]>(this.adminOrderApi, options);
  }

  updateStatus(id: number, status: OrderStatus): Observable<OrderResponse> {
    return this.http.patch<OrderResponse>(`${this.adminOrderApi}/${id}/status`, { status });
  }
}
