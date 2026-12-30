package com.backend.entity;

import java.time.LocalDate;

import com.backend.enums.ApplicationStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "job_applications",
		uniqueConstraints = @UniqueConstraint(columnNames = {"user_id","job_id"}))
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class JobApplication {
	
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY )
	private Long id;
	
	@ManyToOne
	@JoinColumn(name = "user_id" , nullable = false)
	private User user;
	
	@ManyToOne
	@JoinColumn(name = "job_id",nullable = false)
	private Job job;
	
	@Enumerated(EnumType.STRING)
	@Column(nullable = false , length = 30)
	private ApplicationStatus status;
	
	@Column(name = "applied_date" , nullable = false)
	private LocalDate appliedDate;
	
	@Column(columnDefinition = "TEXT")
	private String notes;
	
	@PrePersist
	protected void onCreate() {
		if(status == null) {
			status = ApplicationStatus.APPLIED;
		}
		if(appliedDate == null) {
			appliedDate = LocalDate.now();
		}
	}
	
}
