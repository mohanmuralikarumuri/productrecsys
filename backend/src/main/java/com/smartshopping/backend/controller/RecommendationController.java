package com.smartshopping.backend.controller;

import com.smartshopping.backend.model.Product;
import com.smartshopping.backend.service.RecommendationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/recommendations")
public class RecommendationController {

    private final RecommendationService recommendationService;

    public RecommendationController(RecommendationService recommendationService) {
        this.recommendationService = recommendationService;
    }

    @GetMapping("/{productId}")
    public List<Product> getRecommendations(@PathVariable Long productId) {
        return recommendationService.getRecommendations(productId);
    }

    @PostMapping("/checkout")
    public List<Product> getCheckoutSuggestions(@RequestBody Map<String, List<Long>> payload) {
        return recommendationService.getCheckoutSuggestions(payload.get("productIds"));
    }
}
