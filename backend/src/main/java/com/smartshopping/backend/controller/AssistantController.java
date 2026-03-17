package com.smartshopping.backend.controller;

import com.smartshopping.backend.dto.AssistantRequest;
import com.smartshopping.backend.dto.AssistantResponse;
import com.smartshopping.backend.service.AssistantService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/assistant")
public class AssistantController {

    private final AssistantService assistantService;

    public AssistantController(AssistantService assistantService) {
        this.assistantService = assistantService;
    }

    @PostMapping("/chat")
    public AssistantResponse chat(@Valid @RequestBody AssistantRequest request) {
        String reply = assistantService.generateReply(request.getMessage());
        return new AssistantResponse(reply);
    }
}
