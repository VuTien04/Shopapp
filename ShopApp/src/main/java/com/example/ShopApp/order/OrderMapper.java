package com.example.ShopApp.order;

import com.example.ShopApp.order.dto.OrderItemResponse;
import com.example.ShopApp.order.dto.OrderResponse;
import com.example.ShopApp.order.dto.OrderStatusResponse;

import java.math.BigDecimal;
import java.util.List;

public final class OrderMapper {
    private OrderMapper() {
    }

    public static OrderResponse toResponse(Order order) {
        List<OrderItemResponse> items = order.getItems().stream()
                .map(OrderMapper::toItemResponse)
                .toList();

        return new OrderResponse(
                order.getId(),
                order.getCustomerName(),
                order.getPhone(),
                order.getShippingAddress(),
                order.getNote(),
                order.getStatus(),
                order.getTotalAmount(),
                order.getCreatedAt(),
                items
        );
    }

    public static OrderStatusResponse toStatusResponse(Order order) {
        return new OrderStatusResponse(order.getId(), order.getStatus());
    }

    private static OrderItemResponse toItemResponse(OrderItem item) {
        BigDecimal lineTotal = item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity()));
        return new OrderItemResponse(
                item.getId(),
                item.getProductId(),
                item.getProductName(),
                item.getQuantity(),
                item.getUnitPrice(),
                lineTotal
        );
    }
}
