package com.smartshopping.backend.dto;

import com.smartshopping.backend.model.User;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AuthResponse {
    private String token;
    private UserProfileDto user;

    public static AuthResponse of(String token, User user) {
        return AuthResponse.builder()
                .token(token)
                .user(UserProfileDto.from(user))
                .build();
    }
}
