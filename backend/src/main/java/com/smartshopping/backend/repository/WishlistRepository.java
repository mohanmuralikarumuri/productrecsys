package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.User;
import com.smartshopping.backend.model.Wishlist;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface WishlistRepository extends JpaRepository<Wishlist, Long> {
    Optional<Wishlist> findByUser(User user);
}
