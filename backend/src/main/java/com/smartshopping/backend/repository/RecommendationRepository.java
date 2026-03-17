package com.smartshopping.backend.repository;

import com.smartshopping.backend.model.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {
    List<Recommendation> findTop16BySourceProductId(Long sourceProductId);
}
