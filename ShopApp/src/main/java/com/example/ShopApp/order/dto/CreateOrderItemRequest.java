package com.example.ShopApp.order.dto;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

public record CreateOrderItemRequest(
        Long productId,

        @NotBlank(message = "Ten san pham khong duoc de trong")
        String productName,

        @Min(value = 1, message = "So luong phai lon hon 0")
        int quantity,

        @NotNull(message = "Don gia khong duoc de trong")
        @DecimalMin(value = "0.0", inclusive = false, message = "Don gia phai lon hon 0")
        BigDecimal unitPrice
) {
}
