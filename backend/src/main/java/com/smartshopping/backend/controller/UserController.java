package com.smartshopping.backend.controller;

import com.smartshopping.backend.dto.UserProfileDto;
import com.smartshopping.backend.dto.UserUpdateRequest;
import com.smartshopping.backend.service.UserService;
import jakarta.validation.Valid;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public UserProfileDto getMyProfile(Authentication authentication) {
        return userService.getMyProfile(authentication);
    }

    @PutMapping("/me")
    public UserProfileDto updateProfile(Authentication authentication,
                                        @Valid @RequestBody UserUpdateRequest request) {
        return userService.updateProfile(authentication, request);
    }
}
