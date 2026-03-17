package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long>, JpaSpecificationExecutor<Product> {
    List<Product> findTop20ByCategoryName(String categoryName);
    List<Product> findTop20ByBrandName(String brandName);
}
