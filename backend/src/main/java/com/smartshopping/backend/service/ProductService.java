package com.smartshopping.backend.service;

import com.smartshopping.backend.model.Brand;
import com.smartshopping.backend.model.Category;
import com.smartshopping.backend.model.Product;
import com.smartshopping.backend.repository.BrandRepository;
import com.smartshopping.backend.repository.CategoryRepository;
import com.smartshopping.backend.repository.ProductRepository;
import jakarta.persistence.criteria.Predicate;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Service
public class ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final BrandRepository brandRepository;

    public ProductService(ProductRepository productRepository,
                          CategoryRepository categoryRepository,
                          BrandRepository brandRepository) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.brandRepository = brandRepository;
    }

    public List<Product> getProducts(String search,
                                     String category,
                                     BigDecimal minPrice,
                                     BigDecimal maxPrice,
                                     Double minRating,
                                     String brands) {

        Specification<Product> specification = (root, query, cb) -> {
            List<Predicate> predicates = new ArrayList<>();

            if (search != null && !search.isBlank()) {
                String like = "%" + search.toLowerCase() + "%";
                predicates.add(
                        cb.or(
                                cb.like(cb.lower(root.get("name")), like),
                                cb.like(cb.lower(root.get("description")), like),
                                cb.like(cb.lower(root.join("category").get("name")), like),
                                cb.like(cb.lower(root.join("brand").get("name")), like)
                        )
                );
            }

            if (category != null && !category.isBlank()) {
                predicates.add(cb.equal(root.join("category").get("name"), category));
            }

            if (minPrice != null) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("price"), minPrice));
            }

            if (maxPrice != null) {
                predicates.add(cb.lessThanOrEqualTo(root.get("price"), maxPrice));
            }

            if (minRating != null && minRating > 0) {
                predicates.add(cb.greaterThanOrEqualTo(root.get("rating"), minRating));
            }

            if (brands != null && !brands.isBlank()) {
                String[] brandArray = brands.split(",");
                predicates.add(root.join("brand").get("name").in((Object[]) brandArray));
            }

            return cb.and(predicates.toArray(new Predicate[0]));
        };

        return productRepository.findAll(specification);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));
    }

    public List<Category> getCategories() {
        return categoryRepository.findAll();
    }

    public List<Brand> getBrands() {
        return brandRepository.findAll();
    }
}
