package com.backend.service;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.backend.dto.request.CompanyRequest;
import com.backend.dto.response.CompanyResponse;
import com.backend.entity.Company;
import com.backend.entity.User;
import com.backend.repository.CompanyRepository;
import com.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CompanyService {
	
	private final CompanyRepository companyRepository ;
	private final UserRepository userRepository;
	
	// Get logged-in user
	private User getLoggedInUser() {
		
		String email = SecurityContextHolder.getContext()
						.getAuthentication()
						.getName();
		return userRepository.findByEmail(email);
	}
	
	// Add company
	public CompanyResponse addCompany(CompanyRequest request) {
	
	User user = getLoggedInUser();
	
	Company company = new Company();
	
	company.setCompanyName(request.getCompanyName());
	company.setWebsite(request.getWebsite());
	company.setLocation(request.getLocation());
	company.setDescription(request.getDescription());
	company.setUser(user);
	
	Company savedCompany = companyRepository.save(company);
	
	return mapToResponse(savedCompany);
	}
	
	// get all companies of logged-in user
	public List<CompanyResponse> getAllCompanies(){
		
		User user = getLoggedInUser();
		
		return companyRepository.findByUser_Id(user.getId())
				.stream()
				.map(this::mapToResponse)
				.toList();
	}
	
	// Fetch a company only if it belongs to the logged-in user
	private Company getUserCompany(Long id) {
		
		User user = getLoggedInUser();
		
		return companyRepository.findByIdAndUser_Id(id, user.getId())
				.orElseThrow(() -> new RuntimeException("Company not found"));

	}
	
	//Get a single company by id
	public CompanyResponse getCompanyById(Long id) {
		Company company = getUserCompany(id);
		return mapToResponse(company);
	}
	
	//Update an existing company
	public CompanyResponse updateCompany(Long id , CompanyRequest request) {
		Company company = getUserCompany(id);
		
		company.setCompanyName(request.getCompanyName());
		company.setWebsite(request.getWebsite());
		company.setLocation(request.getWebsite());
		company.setDescription(request.getDescription());
		
		Company uppdatedCompany = companyRepository.save(company);
		
		return mapToResponse(uppdatedCompany);
	}
	
	//Delete a company
	public void deleteCompany(Long id) {
		Company company = getUserCompany(id);
		companyRepository.delete(company);
	}
	
	// convert entity into response DTO
	private CompanyResponse mapToResponse(Company company) {
		
		return new CompanyResponse(company.getId(),
				company.getCompanyName(),
				company.getWebsite(),
				company.getLocation(),
				company.getDescription());
	}
}
