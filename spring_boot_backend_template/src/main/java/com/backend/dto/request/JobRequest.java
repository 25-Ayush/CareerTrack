package com.backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class JobRequest {

	@NotBlank(message = "Job title is required")
	@Size(max = 150 , message = "Job title cannot exceed 150 characters")
	private String title;
	
	@Size(max = 50 , message = "Job type cannot exceed 50 characters")
	private String jobType;
	
	@Size(max = 100 , message = "Location cannot exceed 100 characters")
	private String location;
	
	@Size(max = 100 , message = "Salary package cannot exceed 100 characters ")
	private String salaryPackage;
	
	@Size(max = 255 , message = "Job url cannot exceed 255 characters")
	private String jobUrl;
	
	private String description;
	
	@NotNull(message="Company ID is required")
	private Long companyId;
}
