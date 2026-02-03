package com.example.backend.dto;

import com.example.backend.exception.ApiException;
import org.springframework.http.HttpStatus;

import java.time.Instant;
import java.util.Map;

public record ApiErrorResponse(
        int status,
        String message,
        Map<String, String> errors,
        Instant timestamp
) {

    public static ApiErrorResponse simple(String message) {
        return new ApiErrorResponse(
                HttpStatus.BAD_REQUEST.value(),
                message,
                null,
                Instant.now()
        );
    }

    public static ApiErrorResponse validation(Map<String, String> errors) {
        return new ApiErrorResponse(
                HttpStatus.BAD_REQUEST.value(),
                "Validation failed",
                errors,
                Instant.now()
        );
    }

    public static ApiErrorResponse from(ApiException ex) {
        return new ApiErrorResponse(
                ex.getStatus().value(),
                ex.getMessage(),
                null,
                Instant.now()
        );
    }
}
