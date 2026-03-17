package com.smartshopping.backend.controller;

import com.smartshopping.backend.model.Brand;
import com.smartshopping.backend.model.Category;
import com.smartshopping.backend.model.Product;
import com.smartshopping.backend.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;

@RestController
@RequestMapping("/api")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    @GetMapping("/products")
    public List<Product> getProducts(@RequestParam(required = false) String search,
                                     @RequestParam(required = false) String category,
                                     @RequestParam(required = false) BigDecimal minPrice,
                                     @RequestParam(required = false) BigDecimal maxPrice,
                                     @RequestParam(required = false) Double minRating,
                                     @RequestParam(required = false) String brands) {
        return productService.getProducts(search, category, minPrice, maxPrice, minRating, brands);
    }

    @GetMapping("/products/{id}")
    public Product getProductById(@PathVariable Long id) {
        return productService.getProductById(id);
    }

    @GetMapping("/categories")
    public List<Category> getCategories() {
        return productService.getCategories();
    }

    @GetMapping("/brands")
    public List<Brand> getBrands() {
        return productService.getBrands();
    }
}
