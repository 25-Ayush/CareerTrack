package com.backend.dto.request;

import java.time.LocalDate;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class JobApplicationRequest {

	@NotNull(message = "Job ID id required")
	private Long jobId;
	
	// Optional : if not sent , defaults to todays date
	private LocalDate appliedDate;
	
	// Optional : e.g. "Applied via linkedin" or referal details
	private String notes;
}
