package com.smartshopping.backend.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class AssistantRequest {
    @NotBlank
    private String message;
}
