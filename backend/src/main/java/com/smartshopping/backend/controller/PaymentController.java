package com.smartshopping.backend.controller;

import com.smartshopping.backend.dto.PaymentConfirmRequest;
import com.smartshopping.backend.dto.PaymentInitiateRequest;
import com.smartshopping.backend.model.Payment;
import com.smartshopping.backend.service.PaymentService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/initiate")
    public Payment initiate(@Valid @RequestBody PaymentInitiateRequest request) {
        return paymentService.initiate(request);
    }

    @PostMapping("/confirm")
    public Payment confirm(@Valid @RequestBody PaymentConfirmRequest request) {
        return paymentService.confirm(request);
    }
}
