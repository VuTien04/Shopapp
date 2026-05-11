export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPING' | 'DELIVERED' | 'CANCELLED';

export interface CreateOrderItemRequest {
  productId: number | null;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface CreateOrderRequest {
  customerName: string;
  phone: string;
  shippingAddress: string;
  note: string;
  items: CreateOrderItemRequest[];
}

export interface OrderItemResponse {
  id: number;
  productId: number | null;
  productName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
}

export interface OrderResponse {
  id: number;
  customerName: string;
  phone: string;
  shippingAddress: string;
  note: string;
  status: OrderStatus;
  totalAmount: number;
  createdAt: string;
  items: OrderItemResponse[];
}

export interface OrderStatusResponse {
  orderId: number;
  status: OrderStatus;
}
