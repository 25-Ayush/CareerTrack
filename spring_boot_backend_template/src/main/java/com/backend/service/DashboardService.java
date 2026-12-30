package com.backend.service;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.backend.dto.response.DashboardResponse;
import com.backend.entity.User;
import com.backend.enums.ApplicationStatus;
import com.backend.repository.JobApplicationRepository;
import com.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class DashboardService {

	private final JobApplicationRepository jobApplicationRepository;
	private final UserRepository userRepository;
	
	// Helper: get currently logged-in user from JWT SecurityContext
    private User getLoggedInUser() {
        String email = SecurityContextHolder.getContext()
                .getAuthentication()
                .getName();
        return userRepository.findByEmail(email);
    }
    
    // Get dashboard summary counts for the logged-in user
    public DashboardResponse getDashboardSummary() {
    	Long userId = getLoggedInUser().getId();
    	
    	long totalApplications = jobApplicationRepository.countByUser_Id(userId);
    	long applied = jobApplicationRepository.countByUser_IdAndStatus(userId, ApplicationStatus.APPLIED);
    	long interviewScheduled = jobApplicationRepository.countByUser_IdAndStatus(userId, ApplicationStatus.INTERVIEW_SCHEDULED);
    	long selected = jobApplicationRepository.countByUser_IdAndStatus(userId, ApplicationStatus.SELECTED);
    	long rejected = jobApplicationRepository.countByUser_IdAndStatus(userId, ApplicationStatus.REJECTED);
    	
    	return new DashboardResponse(
    			totalApplications , applied , interviewScheduled , selected , rejected);
    	
    }
}
