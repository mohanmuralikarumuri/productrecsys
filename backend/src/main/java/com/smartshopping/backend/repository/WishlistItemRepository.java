package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.Wishlist;
import com.smartshopping.backend.model.WishlistItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WishlistItemRepository extends JpaRepository<WishlistItem, Long> {
    Optional<WishlistItem> findByWishlistIdAndProductId(Long wishlistId, Long productId);
    void deleteByWishlistAndProductId(Wishlist wishlist, Long productId);
}
