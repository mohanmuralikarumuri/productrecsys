package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.Order;
import com.smartshopping.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Long> {
    List<Order> findByUserOrderByCreatedAtDesc(User user);
}
