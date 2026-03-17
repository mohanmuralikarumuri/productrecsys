package com.smartshopping.backend.dto;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class TrackingResponse {
    private Long orderId;
    private String currentStatus;
}
