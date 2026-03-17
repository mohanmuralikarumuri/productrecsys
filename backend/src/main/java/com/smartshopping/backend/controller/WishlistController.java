package com.smartshopping.backend.controller;

import com.smartshopping.backend.dto.WishlistToggleRequest;
import com.smartshopping.backend.model.Wishlist;
import com.smartshopping.backend.service.WishlistService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wishlist")
public class WishlistController {

    private final WishlistService wishlistService;

    public WishlistController(WishlistService wishlistService) {
        this.wishlistService = wishlistService;
    }

    @GetMapping
    public Wishlist getWishlist(Authentication authentication) {
        return wishlistService.getWishlist(authentication);
    }

    @PostMapping("/toggle")
    public Wishlist toggle(Authentication authentication,
                           @Valid @RequestBody WishlistToggleRequest request) {
        return wishlistService.toggleWishlist(authentication, request.getProductId());
    }
}
