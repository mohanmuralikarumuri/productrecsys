package com.smartshopping.backend.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class WishlistToggleRequest {
    @NotNull
    private Long productId;
}
