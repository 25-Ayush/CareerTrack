package com.backend.service;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.backend.dto.request.ApplicationStatusRequest;
import com.backend.dto.request.JobApplicationRequest;
import com.backend.dto.response.JobApplicationResponse;
import com.backend.entity.Job;
import com.backend.entity.JobApplication;
import com.backend.entity.User;
import com.backend.enums.ApplicationStatus;
import com.backend.repository.JobApplicationRepository;
import com.backend.repository.JobRepository;
import com.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobApplicationService {

	private final JobApplicationRepository jobApplicationRepository;
	private final JobRepository jobRepository;
	private final UserRepository userRepository;
	
	// Helper: get currently logged-in user from JWT SecurityContext
	private User getLoggedInUser() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		return userRepository.findByEmail(email);
	}
	
	// Helper: verify the application exists and belongs to the logged-in user
	private JobApplication getUserApplication(Long applicationId) {
		
		User user = getLoggedInUser();
		return jobApplicationRepository.findByIdAndUser_Id(applicationId, user.getId())
				.orElseThrow(()->new RuntimeException("Application not found"));
	}
	
	// Apply for a job
	public JobApplicationResponse applyForJob(JobApplicationRequest request) {
		User user = getLoggedInUser();
		
		// Verify the job exists and belongs to this user 
		Job job = jobRepository.findByIdAndCompany_User_Id(request.getJobId(),user.getId() )
				.orElseThrow(()->new RuntimeException("Job not found"));
		
		// prevent duplicate applications for the same job 
		if(jobApplicationRepository.existsByUser_IdAndJob_Id(user.getId(), job.getId())) {
			throw new RuntimeException("You have already applied for this job");
		}
		
		JobApplication application = new JobApplication();
		application.setUser(user);
		application.setJob(job);
		application.setStatus(ApplicationStatus.APPLIED);
		application.setAppliedDate(request.getAppliedDate());
		application.setNotes(request.getNotes());
		
		JobApplication saved = jobApplicationRepository.save(application);
		return mapToResponse(saved);
	}
	
	// Get all applications of the logged-in user
	public List<JobApplicationResponse> getAllApplications(){
		User user = getLoggedInUser();
		
		return jobApplicationRepository.findByUser_Id(user.getId())
				.stream()
				.map(this::mapToResponse)
				.toList();
	}
	
	// Get a single application by ID
	public JobApplicationResponse getApplicationById(Long id) {
		JobApplication application = getUserApplication(id);
		return mapToResponse(application);
	}
	
	// Update application status  (and notes if provided)
	public JobApplicationResponse updateApplicationStatus(Long id , ApplicationStatusRequest request) {
		JobApplication application = getUserApplication(id);
		
		application.setStatus(request.getStatus());
		if(request.getNotes() != null) {
			application.setNotes(request.getNotes());
		}
		
		JobApplication updated = jobApplicationRepository.save(application);
		return mapToResponse(updated);
	}
	
	// Delete an application
	public void deleteApplication(Long id) {
		JobApplication application = getUserApplication(id);
		jobApplicationRepository.delete(application);
	}
	
	// Convert JobApplication entity to JobApplicationResponse DTO
	private JobApplicationResponse mapToResponse(JobApplication application) {
		Job job = application.getJob();
		return new JobApplicationResponse(
				application.getId(),
				job.getId(),
				job.getTitle(),
				job.getCompany().getId(),
				job.getCompany().getCompanyName(),
				application.getStatus(),
				application.getAppliedDate(),
				application.getNotes());
				
	}
}
