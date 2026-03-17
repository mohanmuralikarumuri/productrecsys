package com.smartshopping.backend.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

@Data
public class OrderRequest {
    @Valid
    @NotNull
    private AddressRequest address;

    @NotNull
    private BigDecimal totalAmount;

    @NotBlank
    private String paymentTransactionId;

    @Valid
    @NotNull
    private List<OrderItemRequest> items;
}
