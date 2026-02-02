package com.example.backend.exception;

public class ConfilictException extends Throwable {
    public ConfilictException(String email) {
        super("Email already in use: " + email);
    }
}
