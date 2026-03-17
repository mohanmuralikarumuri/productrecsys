package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.Cart;
import com.smartshopping.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CartRepository extends JpaRepository<Cart, Long> {
    Optional<Cart> findByUser(User user);
}
