package com.smartshopping.backend.controller;

import com.smartshopping.backend.dto.CartItemRequest;
import com.smartshopping.backend.model.Cart;
import com.smartshopping.backend.service.CartService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/cart")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public Cart getCart(Authentication authentication) {
        return cartService.getCart(authentication);
    }

    @PostMapping("/items")
    public Cart addToCart(Authentication authentication,
                          @Valid @RequestBody CartItemRequest request) {
        return cartService.addToCart(authentication, request.getProductId(), request.getQuantity());
    }

    @PutMapping("/items/{itemId}")
    public Cart updateCartItem(Authentication authentication,
                               @PathVariable Long itemId,
                               @RequestBody Map<String, Integer> payload) {
        return cartService.updateItemQuantity(authentication, itemId, payload.getOrDefault("quantity", 1));
    }

    @DeleteMapping("/items/{itemId}")
    public Cart removeCartItem(Authentication authentication, @PathVariable Long itemId) {
        return cartService.removeItem(authentication, itemId);
    }
}
