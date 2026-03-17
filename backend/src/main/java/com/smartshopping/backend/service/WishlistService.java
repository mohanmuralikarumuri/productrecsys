package com.smartshopping.backend.service;

import com.smartshopping.backend.model.*;
import com.smartshopping.backend.repository.ProductRepository;
import com.smartshopping.backend.repository.WishlistItemRepository;
import com.smartshopping.backend.repository.WishlistRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class WishlistService {

    private final WishlistRepository wishlistRepository;
    private final WishlistItemRepository wishlistItemRepository;
    private final ProductRepository productRepository;
    private final UserService userService;

    public WishlistService(WishlistRepository wishlistRepository,
                           WishlistItemRepository wishlistItemRepository,
                           ProductRepository productRepository,
                           UserService userService) {
        this.wishlistRepository = wishlistRepository;
        this.wishlistItemRepository = wishlistItemRepository;
        this.productRepository = productRepository;
        this.userService = userService;
    }

    public Wishlist getWishlist(Authentication authentication) {
        User user = userService.getCurrentUser(authentication);
        return wishlistRepository.findByUser(user)
                .orElseGet(() -> wishlistRepository.save(Wishlist.builder().user(user).build()));
    }

    public Wishlist toggleWishlist(Authentication authentication, Long productId) {
        Wishlist wishlist = getWishlist(authentication);

        WishlistItem existing = wishlistItemRepository
                .findByWishlistIdAndProductId(wishlist.getId(), productId)
                .orElse(null);

        if (existing != null) {
            wishlist.getItems().remove(existing);
            wishlistItemRepository.delete(existing);
        } else {
            Product product = productRepository.findById(productId)
                    .orElseThrow(() -> new IllegalArgumentException("Product not found"));
            WishlistItem item = WishlistItem.builder()
                    .wishlist(wishlist)
                    .product(product)
                    .build();
            wishlist.getItems().add(item);
            wishlistItemRepository.save(item);
        }

        return wishlistRepository.save(wishlist);
    }
}
