package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.Address;
import com.smartshopping.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface AddressRepository extends JpaRepository<Address, Long> {
    List<Address> findByUser(User user);
}
