package com.backend.dto.response;

import java.time.LocalDate;

import com.backend.enums.ApplicationStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class JobApplicationResponse {

	private Long id;
	private Long jobId;
	private String jobTitle;
	private Long companyId;
	private String companyName;
	private ApplicationStatus status;
	private LocalDate appliedDate;
	private String notes;
}
