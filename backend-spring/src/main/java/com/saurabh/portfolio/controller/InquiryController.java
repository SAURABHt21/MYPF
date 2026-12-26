package com.saurabh.portfolio.controller;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Reference REST Controller blueprint for standalone Spring Boot + MySQL deployment.
 * Public POST /api/inquiries accepts validated project inquiries.
 * Admin GET/PATCH/DELETE /api/admin/inquiries/** require OWNER role via Spring Security JWT.
 */
@RestController
@RequestMapping("/api")
public class InquiryController {

    public record InquiryRequest(
            @NotBlank @Size(min = 2, max = 100) String fullName,
            @NotBlank @Email @Size(max = 160) String email,
            @Size(max = 30) String phone,
            @Size(max = 120) String company,
            @NotBlank @Size(max = 100) String serviceRequired,
            @NotBlank @Size(min = 15, max = 3000) String projectDescription,
            @NotBlank @Size(max = 60) String estimatedBudget,
            @Size(max = 100) String expectedTimeline,
            @Size(max = 1500) String additionalRequirements
    ) {}

    @PostMapping("/inquiries")
    public ResponseEntity<Map<String, String>> submitInquiry(@Valid @RequestBody InquiryRequest request) {
        // Persist via InquiryRepository (MySQL / Spring Data JPA) and dispatch optional SMTP notification.
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(Map.of("message", "Inquiry validated and queued for persistence."));
    }
}
