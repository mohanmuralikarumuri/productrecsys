package com.smartshopping.backend.service;

import org.springframework.stereotype.Service;

@Service
public class AssistantService {

    public String generateReply(String message) {
        String text = message.toLowerCase();

        if (text.contains("track") || text.contains("order")) {
            return "You can track your order from My Orders or by opening the Order Tracking page for your order ID.";
        }

        if (text.contains("delivery")) {
            return "Delivery timelines depend on the product and location. Most orders are delivered in 2-5 days.";
        }

        if (text.contains("recommend") || text.contains("suggest")) {
            return "Check the Recommended Products and Frequently Bought Together sections for smart suggestions.";
        }

        if (text.contains("payment") || text.contains("upi")) {
            return "UPI payments are processed securely through our payment gateway flow.";
        }

        return "I can help with order tracking, product recommendations, and delivery updates. Ask me anything specific.";
    }
}
