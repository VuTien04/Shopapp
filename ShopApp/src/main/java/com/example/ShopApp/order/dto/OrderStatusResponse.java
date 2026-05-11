package com.example.ShopApp.order.dto;

import com.example.ShopApp.order.OrderStatus;

public record OrderStatusResponse(
        Long orderId,
        OrderStatus status
) {
}
