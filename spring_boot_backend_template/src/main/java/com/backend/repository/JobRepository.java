package com.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entity.Job;

@Repository
public interface JobRepository extends JpaRepository<Job, Long>{
	
	// Get all the jobs belonging to the logged-in user
	List<Job> findByCompany_User_Id(Long userId);
	
	// Get all jobs under a specific company owned by the logged-in user
	List<Job> findByCompany_IdAndCompany_User_Id(Long companyId , Long userId);
	
	//Get a single job only if it belongs to the logged-in user
	Optional<Job> findByIdAndCompany_User_Id(Long id , Long userId);
}
