package com.backend.dto.response;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class UserProfileResponse {

	private Long id;
	private String fullName;
	private String email;
	private String phone;
	private LocalDateTime createdAt;
}
