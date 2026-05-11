package com.example.ShopApp.order;

public class OrderNotFoundException extends RuntimeException {
    public OrderNotFoundException(Long id) {
        super("Khong tim thay don hang voi id: " + id);
    }
}
