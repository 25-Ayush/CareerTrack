package com.backend.security;

import java.io.IOException;
import java.util.List;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter{
	
	private final JwtService jwtService;
	
	public JwtAuthenticationFilter(JwtService jwtService) {
		this.jwtService = jwtService;
	}
	
	@Override
	protected boolean shouldNotFilter(HttpServletRequest request) {
	    return request.getServletPath().startsWith("/api/auth/");
	}

	@Override
	protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
			throws ServletException, IOException {
		
		String header = request.getHeader("Authorization");
		
		if(header != null && header.startsWith("Bearer ")) {
			
			String token = header.substring(7);
			
			try {
				Claims claims = jwtService.parseToken(token);
				
				String email = claims.getSubject();
				String role = claims.get("role" , String.class);
				
				if(email != null && role != null && 
						SecurityContextHolder.getContext().getAuthentication() == null) {
					
					var authority = new SimpleGrantedAuthority("ROLE_"+role);
					
					var authentication = new UsernamePasswordAuthenticationToken(email , null , List.of(authority));
					
					SecurityContextHolder.getContext().setAuthentication(authentication);
				}
			}catch(JwtException | IllegalArgumentException e) {
				
				SecurityContextHolder.clearContext();
			}
		}
		
		filterChain.doFilter(request, response);
		
	}

}
