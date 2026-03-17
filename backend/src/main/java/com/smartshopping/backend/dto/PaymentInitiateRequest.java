package com.smartshopping.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PaymentInitiateRequest {
    @NotNull
    private BigDecimal amount;

    @NotBlank
    private String method;

    @NotBlank
    private String provider;
}
