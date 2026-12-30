package com.backend.dto.request;

import com.backend.enums.ApplicationStatus;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ApplicationStatusRequest {

	@NotNull(message = "Status is required")
	private ApplicationStatus status;
	
	// Optional : update notes ( e.g. "Technical interview is on Friday at 10 AM")
	private String notes;
}
