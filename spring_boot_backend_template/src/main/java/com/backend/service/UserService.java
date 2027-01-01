package com.backend.service;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.backend.dto.request.LoginRequest;
import com.backend.dto.request.RegisterRequest;
import com.backend.dto.request.UpdateProfileRequest;
import com.backend.dto.response.AuthResponse;
import com.backend.dto.response.UserProfileResponse;
import com.backend.entity.User;
import com.backend.repository.UserRepository;
import com.backend.security.JwtService;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {
	
	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtService jwtService;
	
	public AuthResponse registerUser(RegisterRequest request) {
		
		//1. check whether the email already exists
		if(userRepository.existsByEmail(request.getEmail())) {
			throw new RuntimeException("Email is already registered");
		}
		
		// 2. Create User entity
		
		User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .build();
		
		// 3. save user in database
		
		User savedUser = userRepository.save(user);
		
		// 4. return response
		
		return new AuthResponse(
				"Registration Successful",
				null,
				savedUser.getId(),
				savedUser.getFullName(),
				savedUser.getEmail()
				);
	}
	
	public AuthResponse loginUser(LoginRequest request) {
		
		User user = userRepository.findByEmail(request.getEmail());
		
		if(user == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) { 
				throw new RuntimeException("Invalid email or password");
		}
		
		String token = jwtService.generateToken(user.getEmail());
		
		return new AuthResponse(
				"Login successful",
				token,
				user.getId(),
				user.getFullName(),
				user.getEmail()
				);
	}
	
    // Helper: get currently logged-in user from JWT SecurityContext
    private User getLoggedInUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();
        User user = userRepository.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("User not found");
        }
        return user;
    }

    // View logged-in user's profile
    public UserProfileResponse getProfile() {
        User user = getLoggedInUser();
        return mapToProfileResponse(user);
    }

    // Update logged-in user's profile
    public UserProfileResponse updateProfile(UpdateProfileRequest request) {
        User user = getLoggedInUser();

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());

        User updatedUser = userRepository.save(user);
        return mapToProfileResponse(updatedUser);
    }

    // Convert User entity to UserProfileResponse DTO
    private UserProfileResponse mapToProfileResponse(User user) {
        return new UserProfileResponse(
                user.getId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getCreatedAt()
        );
    }
	
	
}
