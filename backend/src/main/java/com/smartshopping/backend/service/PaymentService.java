package com.smartshopping.backend.service;

import com.smartshopping.backend.dto.PaymentConfirmRequest;
import com.smartshopping.backend.dto.PaymentInitiateRequest;
import com.smartshopping.backend.model.Payment;
import com.smartshopping.backend.repository.PaymentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public Payment initiate(PaymentInitiateRequest request) {
        Payment payment = Payment.builder()
                .transactionId("TXN-" + UUID.randomUUID().toString().substring(0, 12).toUpperCase())
                .amount(request.getAmount())
                .method(request.getMethod())
                .provider(request.getProvider())
                .status("PENDING")
                .createdAt(LocalDateTime.now())
                .build();

        return paymentRepository.save(payment);
    }

    public Payment confirm(PaymentConfirmRequest request) {
        Payment payment = paymentRepository.findByTransactionId(request.getTransactionId())
                .orElseThrow(() -> new IllegalArgumentException("Transaction not found"));

        payment.setStatus(request.getStatus());
        return paymentRepository.save(payment);
    }
}
