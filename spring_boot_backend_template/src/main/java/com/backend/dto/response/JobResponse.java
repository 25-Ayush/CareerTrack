package com.backend.dto.response;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class JobResponse {

	private Long id;
	private String title;
	private String jobType;
	private String location;
	private String salaryPackage;
	private String jobUrl;
	private String description;
	private Long companyId;
	private String companyName;
	private LocalDateTime createdAt;
}
