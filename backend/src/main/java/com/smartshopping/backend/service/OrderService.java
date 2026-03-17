package com.smartshopping.backend.service;

import com.smartshopping.backend.dto.AddressRequest;
import com.smartshopping.backend.dto.OrderItemRequest;
import com.smartshopping.backend.dto.OrderRequest;
import com.smartshopping.backend.dto.TrackingResponse;
import com.smartshopping.backend.model.*;
import com.smartshopping.backend.repository.AddressRepository;
import com.smartshopping.backend.repository.OrderRepository;
import com.smartshopping.backend.repository.ProductRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final AddressRepository addressRepository;
    private final UserService userService;

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        AddressRepository addressRepository,
                        UserService userService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.addressRepository = addressRepository;
        this.userService = userService;
    }

    public Order placeOrder(Authentication authentication, OrderRequest request) {
        User user = userService.getCurrentUser(authentication);

        Address address = toAddressEntity(user, request.getAddress());
        Address savedAddress = addressRepository.save(address);

        Order order = Order.builder()
                .user(user)
                .address(savedAddress)
                .totalAmount(request.getTotalAmount())
                .status(OrderStatus.ORDER_PLACED)
                .createdAt(LocalDateTime.now())
                .paymentTransactionId(request.getPaymentTransactionId())
                .build();

        List<OrderItem> orderItems = new ArrayList<>();
        for (OrderItemRequest itemRequest : request.getItems()) {
            Product product = productRepository.findById(itemRequest.getProductId())
                    .orElseThrow(() -> new IllegalArgumentException("Product not found"));

            OrderItem item = OrderItem.builder()
                    .order(order)
                    .product(product)
                    .quantity(itemRequest.getQuantity())
                    .priceAtPurchase(itemRequest.getPriceAtPurchase())
                    .build();

            orderItems.add(item);
        }

        order.setItems(orderItems);
        return orderRepository.save(order);
    }

    public List<Order> getMyOrders(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return orderRepository.findByUserOrderByCreatedAtDesc(user);
    }

    public Order getOrderById(Authentication authentication, Long orderId) {
        User user = userService.getCurrentUser(authentication);
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new IllegalArgumentException("Order not found"));

        if (!order.getUser().getId().equals(user.getId())) {
            throw new IllegalArgumentException("Unauthorized order access");
        }

        return order;
    }

    public TrackingResponse trackOrder(Authentication authentication, Long orderId) {
        Order order = getOrderById(authentication, orderId);

        return TrackingResponse.builder()
                .orderId(order.getId())
                .currentStatus(toFrontendStatus(order.getStatus()))
                .build();
    }

    private Address toAddressEntity(User user, AddressRequest request) {
        return Address.builder()
                .user(user)
                .fullName(request.getFullName())
                .mobileNumber(request.getMobileNumber())
                .streetAddress(request.getStreetAddress())
                .city(request.getCity())
                .state(request.getState())
                .postalCode(request.getPostalCode())
                .build();
    }

    private String toFrontendStatus(OrderStatus status) {
        return switch (status) {
            case ORDER_PLACED -> "Order Placed";
            case PACKED -> "Packed";
            case SHIPPED -> "Shipped";
            case OUT_FOR_DELIVERY -> "Out for Delivery";
            case DELIVERED -> "Delivered";
        };
    }
}
