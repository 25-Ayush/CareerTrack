package com.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class AuthResponse {
	
	private String message;
	private String token;
	private Long userId;
	private String fullName;
	private String email;
}
