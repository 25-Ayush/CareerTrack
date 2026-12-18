package com.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.backend.entity.User;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    // Find a user by email
    User findByEmail(String email);

    // Check whether an email already exists
    boolean existsByEmail(String email);
}