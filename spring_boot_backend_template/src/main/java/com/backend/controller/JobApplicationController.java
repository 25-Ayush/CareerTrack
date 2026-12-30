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

import com.backend.dto.request.ApplicationStatusRequest;
import com.backend.dto.request.JobApplicationRequest;
import com.backend.dto.response.JobApplicationResponse;
import com.backend.service.JobApplicationService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class JobApplicationController {

	private final JobApplicationService jobApplicationService;
	
	// Apply for a job
	@PostMapping
	public ResponseEntity<JobApplicationResponse> appluForJob(
			@Valid @RequestBody JobApplicationRequest request){
		JobApplicationResponse response = jobApplicationService.applyForJob(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}
	
	  // Get all applications of the logged-in user
    @GetMapping
    public ResponseEntity<List<JobApplicationResponse>> getAllApplications() {
        return ResponseEntity.ok(jobApplicationService.getAllApplications());
    }

    // Get a single application by ID
    @GetMapping("/{id}")
    public ResponseEntity<JobApplicationResponse> getApplicationById(
            @PathVariable Long id) {
        return ResponseEntity.ok(jobApplicationService.getApplicationById(id));
    }

    // Update application status (and optional notes)
    @PutMapping("/{id}/status")
    public ResponseEntity<JobApplicationResponse> updateApplicationStatus(
            @PathVariable Long id,
            @Valid @RequestBody ApplicationStatusRequest request) {
        return ResponseEntity.ok(
                jobApplicationService.updateApplicationStatus(id, request)
        );
    }

    // Withdraw / Delete an application
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteApplication(@PathVariable Long id) {
        jobApplicationService.deleteApplication(id);
        return ResponseEntity.ok("Application withdrawn successfully");
    }
}
