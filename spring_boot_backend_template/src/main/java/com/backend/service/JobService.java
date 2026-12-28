package com.backend.service;

import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.backend.dto.request.JobRequest;
import com.backend.dto.response.JobResponse;
import com.backend.entity.Company;
import com.backend.entity.Job;
import com.backend.entity.User;
import com.backend.repository.CompanyRepository;
import com.backend.repository.JobRepository;
import com.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class JobService {

	private final JobRepository jobRepository;
	private final  CompanyRepository companyRepository;
	private final UserRepository userRepository;
	
	// Helper : get currently logged-in user from JWT SecurityContext
	private User getLoggedInUser() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();
		return userRepository.findByEmail(email);
	}
	
	// Helper: verify the company exists and belongs to the logged-in user
	private Company getUserCompany(Long companyId) {
		User user = getLoggedInUser();
		return companyRepository.findByIdAndUser_Id(companyId, user.getId())
				.orElseThrow(()->new RuntimeException("Company not found"));
	}
	
	// Helper: verify the job exists and belongs to the logged-in user
	private Job getUserJob(Long jobId) {
		User user = getLoggedInUser();
		return jobRepository.findByIdAndCompany_User_Id(jobId, user.getId())
				.orElseThrow(()-> new RuntimeException("Job not found"));
	}
	
	// Add a new Job
	public JobResponse addJob(JobRequest request) {
		Company company = getUserCompany(request.getCompanyId());
		
		Job job = new Job();
		job.setTitle(request.getTitle());
		job.setJobType(request.getJobType());
		job.setLocation(request.getLocation());
		job.setSalaryPackage(request.getSalaryPackage());
		job.setJobUrl(request.getJobUrl());
		job.setDescription(request.getDescription());
		job.setCompany(company);
		
		Job savedJob = jobRepository.save(job);
		return mapToResponse(savedJob);
	}
	
	// Get all the jobs of logged-in user
	public  List<JobResponse> getAllJobs(){
		User user = getLoggedInUser();
		
		return jobRepository.findByCompany_User_Id(user.getId())
				.stream()
				.map(this::mapToResponse)
				.toList();
	}
	
	// Get all jobs under a specific company of the logged-in user
	public List<JobResponse> getJobsByComppany(Long companyId){
		Company company = getUserCompany(companyId);
		
		return jobRepository.findByCompany_IdAndCompany_User_Id(company.getId(), company.getUser().getId())
				.stream()
				.map(this::mapToResponse)
				.toList();
	}
	
	// Get a single job by ID
	public JobResponse getJobById(Long id) {
		Job job = getUserJob(id);
		return mapToResponse(job);
	}
	
	// Update an existing job
	public JobResponse updateJob(Long id , JobRequest request) {
		Job job = getUserJob(id);
		Company company = getUserCompany(request.getCompanyId());
		
		job.setTitle(request.getTitle());
		job.setJobType(request.getJobType());
		job.setLocation(request.getLocation());
		job.setSalaryPackage(request.getSalaryPackage());
		job.setJobUrl(request.getJobUrl());
		job.setDescription(request.getDescription());
		job.setCompany(company);
		
	    Job updatedJob = jobRepository.save(job);
	    return mapToResponse(updatedJob);
	}
	
	// Delete a job
	public void deleteJob(Long id) {
		Job job = getUserJob(id);
		jobRepository.delete(job);
	}
	
	// Convert Job entity to JobResponse DTO
	private JobResponse mapToResponse(Job job) {
		return new JobResponse(
				job.getId(),
				job.getTitle(),
				job.getJobType(),
				job.getLocation(),
				job.getSalaryPackage(),
				job.getJobUrl(),
				job.getDescription(),
				job.getCompany().getId(),
				job.getCompany().getCompanyName(),
				job.getCreatedAt()
				);
	}
}
