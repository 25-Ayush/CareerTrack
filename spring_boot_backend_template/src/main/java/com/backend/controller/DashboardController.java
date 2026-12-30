package com.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.backend.dto.response.DashboardResponse;
import com.backend.service.DashboardService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

	private final  DashboardService dashboardService;
	
	// Get dashboard summary counts for the logged-in user 
	@GetMapping
	public ResponseEntity<DashboardResponse> getDashboardSummary(){
		return ResponseEntity.ok(dashboardService.getDashboardSummary());
	}
}
