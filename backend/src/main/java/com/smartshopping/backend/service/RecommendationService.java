package com.smartshopping.backend.service;

import com.smartshopping.backend.model.Product;
import com.smartshopping.backend.model.Recommendation;
import com.smartshopping.backend.repository.ProductRepository;
import com.smartshopping.backend.repository.RecommendationRepository;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.*;

@Service
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final ProductRepository productRepository;

    public RecommendationService(RecommendationRepository recommendationRepository,
                                 ProductRepository productRepository) {
        this.recommendationRepository = recommendationRepository;
        this.productRepository = productRepository;
    }

    public List<Product> getRecommendations(Long productId) {
        List<Recommendation> explicit = recommendationRepository.findTop16BySourceProductId(productId);
        if (!explicit.isEmpty()) {
            return explicit.stream().map(Recommendation::getRecommendedProduct).toList();
        }

        Product source = productRepository.findById(productId)
                .orElseThrow(() -> new IllegalArgumentException("Product not found"));

        List<Product> sameCategory = productRepository.findTop20ByCategoryName(source.getCategory().getName());
        List<Product> sameBrand = productRepository.findTop20ByBrandName(source.getBrand().getName());

        LinkedHashMap<Long, Product> merged = new LinkedHashMap<>();
        sameCategory.forEach(product -> {
            if (!product.getId().equals(productId)) merged.put(product.getId(), product);
        });
        sameBrand.forEach(product -> {
            if (!product.getId().equals(productId)) merged.put(product.getId(), product);
        });

        return merged.values().stream().limit(16).toList();
    }

    public List<Product> getCheckoutSuggestions(List<Long> productIds) {
        if (productIds == null || productIds.isEmpty()) {
            return List.of();
        }

        Set<Long> seen = new HashSet<>(productIds);
        LinkedHashMap<Long, Product> suggestions = new LinkedHashMap<>();

        for (Long productId : productIds) {
            List<Product> recs = getRecommendations(productId);
            for (Product product : recs) {
                if (!seen.contains(product.getId())) {
                    suggestions.put(product.getId(), product);
                }
            }
        }

        return suggestions.values().stream().limit(12).toList();
    }
}
