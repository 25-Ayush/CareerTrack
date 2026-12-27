package com.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import com.backend.dto.request.CompanyRequest;
import com.backend.dto.response.CompanyResponse;
import com.backend.service.CompanyService;

import org.springframework.web.bind.annotation.RequestBody; 
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/companies")
@RequiredArgsConstructor
public class CompanyController {
	
	private final CompanyService companyService;
	
	//Add company
	@PostMapping
	public ResponseEntity<CompanyResponse> addCompany(
			@Valid @RequestBody CompanyRequest request){
		
		CompanyResponse response = companyService.addCompany(request);
		
		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}
	
	//Get all the companies of the logged-in user
	@GetMapping
	public ResponseEntity<List<CompanyResponse>>getAllCompanies(){
		return ResponseEntity.ok(companyService.getAllCompanies());
	}
	
	//Get a single company by ID
	@GetMapping("/{id}")
	public ResponseEntity<CompanyResponse>getCompanyById(@PathVariable Long id){
		return ResponseEntity.ok(companyService.getCompanyById(id));
	}
	
	//Update a company
	@PutMapping("/{id}")
	public ResponseEntity<CompanyResponse> updateCompany(
			@PathVariable Long id , @Valid @RequestBody CompanyRequest request){
		return ResponseEntity.ok(companyService.updateCompany(id, request));
	}
	
	//Delete a company
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteCompany(@PathVariable Long id){
		companyService.deleteCompany(id);
		return ResponseEntity.ok("Company delete successfully");
	}

}
