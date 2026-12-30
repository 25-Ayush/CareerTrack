package com.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entity.JobApplication;
import com.backend.enums.ApplicationStatus;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long>{
	
	// Get all applications of the logged-in user
	List<JobApplication> findByUser_Id(Long userId);
	
	// Get a single application only if it belongs to the logged-in user
	Optional<JobApplication> findByIdAndUser_Id(Long id , Long userId);
	
	// Check if the user already applied for this job
	boolean existsByUser_IdAndJob_Id(Long userId , Long jobId);
	
	// Dashboard : total applications for a user
	long countByUser_Id(Long userId);
	
	// Dashboard : count applications by status for a user
	long countByUser_IdAndStatus(Long userId , ApplicationStatus status);
	 
	
}
