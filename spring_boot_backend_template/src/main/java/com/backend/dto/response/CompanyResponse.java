package com.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CompanyResponse {
	
	private Long id;
	private String companyName;
	private String website;
	private String location;
	private String description;
}
