package com.backend.dto.response;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DashboardResponse {

	private long totalApplications;
	private long applied;
	private long interviewScheduled;
	private long selected;
	private long rejected;
}
