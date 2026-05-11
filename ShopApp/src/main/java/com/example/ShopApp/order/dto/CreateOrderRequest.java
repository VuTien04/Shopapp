package com.example.ShopApp.order.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;

import java.util.List;

public record CreateOrderRequest(
        @NotBlank(message = "Ten khach hang khong duoc de trong")
        String customerName,

        @NotBlank(message = "So dien thoai khong duoc de trong")
        String phone,

        @NotBlank(message = "Dia chi giao hang khong duoc de trong")
        String shippingAddress,

        String note,

        @Valid
        @NotEmpty(message = "Don hang phai co it nhat 1 san pham")
        List<CreateOrderItemRequest> items
) {
}
