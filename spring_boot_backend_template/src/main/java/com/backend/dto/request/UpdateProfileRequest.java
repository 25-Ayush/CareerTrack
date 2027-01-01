package com.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileRequest {

	@NotBlank(message = "Full name is required")
	@Size(max = 100 , message = "Full name cannot exceed 100 characters")
	private String fullName;
	
	@Size(max = 15 , message = "Phone cannot exceed 15 characters")
	private String phone;
}
