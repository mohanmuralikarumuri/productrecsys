package com.smartshopping.backend.service;

import com.smartshopping.backend.dto.UserProfileDto;
import com.smartshopping.backend.dto.UserUpdateRequest;
import com.smartshopping.backend.model.User;
import com.smartshopping.backend.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public User getCurrentUser(Authentication authentication) {
        String username = authentication.getName();
        return userRepository.findByUsername(username)
                .orElseThrow(() -> new IllegalArgumentException("User not found"));
    }

    public UserProfileDto getMyProfile(Authentication authentication) {
        return UserProfileDto.from(getCurrentUser(authentication));
    }

    public UserProfileDto updateProfile(Authentication authentication, UserUpdateRequest request) {
        User user = getCurrentUser(authentication);
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        return UserProfileDto.from(userRepository.save(user));
    }
}
