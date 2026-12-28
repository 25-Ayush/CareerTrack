package com.backend.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.dto.request.JobRequest;
import com.backend.dto.response.JobResponse;
import com.backend.service.JobService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
public class JobController {

	private final JobService jobService;
	
	// Add a new job
	@PostMapping
	public ResponseEntity<JobResponse> addJob(
			@Valid @RequestBody JobRequest request){
		JobResponse response = jobService.addJob(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}
	
	// Get all jobs of the logged-in user
	@GetMapping
	public ResponseEntity<List<JobResponse>> getAllJobs(){
		return ResponseEntity.ok(jobService.getAllJobs());
	}
	
	// Get all jobs under a specific company
	@GetMapping("/company/{companyId}")
	public ResponseEntity<List<JobResponse>> getJobsByCompany(@PathVariable Long companyId){
		return ResponseEntity.ok(jobService.getJobsByComppany(companyId));
	}
	
	// Get a single job by ID
	@GetMapping("/{id}")
	public ResponseEntity<JobResponse> getJobById(@PathVariable Long id){
		return ResponseEntity.ok(jobService.getJobById(id));
	}
	
	// Update a job
	@PutMapping("/{id}")
	public ResponseEntity<JobResponse> uppdateJob(
			@PathVariable Long id , @Valid @RequestBody JobRequest request){
		return ResponseEntity.ok(jobService.updateJob(id, request));
	}
	
	// Delete a job
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteJob(@PathVariable Long id){
		jobService.deleteJob(id);
		return ResponseEntity.ok("Job deleted successfully");
	}
	
}
