package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entity.Company;
import java.util.List;
import java.util.Optional;

@Repository
public interface CompanyRepository extends JpaRepository<Company, Long>{

	//Fetch all companies belonging to a specific user
	List<Company> findByUser_Id(Long userId);
	
	//Fetch a single company only if it belongs to that specific user
	Optional<Company> findByIdAndUser_Id(Long id , Long userId);
}
