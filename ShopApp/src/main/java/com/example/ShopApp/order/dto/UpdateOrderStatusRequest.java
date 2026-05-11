package com.example.ShopApp.order.dto;

import com.example.ShopApp.order.OrderStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateOrderStatusRequest(
        @NotNull(message = "Trang thai khong duoc de trong")
        OrderStatus status
) {
}
