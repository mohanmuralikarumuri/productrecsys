package com.smartshopping.backend.controller;

import com.smartshopping.backend.dto.OrderRequest;
import com.smartshopping.backend.dto.TrackingResponse;
import com.smartshopping.backend.model.Order;
import com.smartshopping.backend.service.OrderService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/orders")
public class OrderController {

    private final OrderService orderService;

    public OrderController(OrderService orderService) {
        this.orderService = orderService;
    }

    @PostMapping
    public Order placeOrder(Authentication authentication,
                            @Valid @RequestBody OrderRequest request) {
        return orderService.placeOrder(authentication, request);
    }

    @GetMapping("/my")
    public List<Order> myOrders(Authentication authentication) {
        return orderService.getMyOrders(authentication);
    }

    @GetMapping("/{orderId}")
    public Order getOrderById(Authentication authentication,
                              @PathVariable Long orderId) {
        return orderService.getOrderById(authentication, orderId);
    }

    @GetMapping("/{orderId}/tracking")
    public TrackingResponse trackOrder(Authentication authentication,
                                       @PathVariable Long orderId) {
        return orderService.trackOrder(authentication, orderId);
    }
}
