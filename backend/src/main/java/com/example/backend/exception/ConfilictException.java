package com.example.backend.exception;

import org.springframework.http.HttpStatus;

public class ConfilictException extends ApiException {
    public ConfilictException(String message) {
        super(message);
    }

    @Override
    public HttpStatus getStatus() {
        return HttpStatus.CONFLICT;
    }
}
