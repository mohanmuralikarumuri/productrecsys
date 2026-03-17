package com.smartshopping.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class PaymentConfirmRequest {
    @NotBlank
    private String transactionId;

    @NotNull
    private Long orderId;

    @NotBlank
    private String status;
}
