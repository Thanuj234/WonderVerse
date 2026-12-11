package com.wonderverse.exception;

import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.AuthenticationException;

import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.*;

import org.springframework.web.server.ResponseStatusException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>>
            handleValidationErrors(

                MethodArgumentNotValidException ex) {

        Map<String, String> errors =
            new LinkedHashMap<>();

        ex.getBindingResult()

            .getFieldErrors()

            .forEach(error ->

                errors.put(

                    error.getField(),

                    error.getDefaultMessage()

                )

            );

        Map<String, Object> response =
            new LinkedHashMap<>();

        response.put("status", 400);

        response.put("message", "Validation failed");

        response.put("errors", errors);

        return ResponseEntity.badRequest().body(response);

    }

    @ExceptionHandler(ResponseStatusException.class)
    public ResponseEntity<Map<String, Object>>
            handleResponseStatusException(

                ResponseStatusException ex) {

        Map<String, Object> response =
            new LinkedHashMap<>();

        response.put(
            "status", ex.getStatusCode().value()
        );

        response.put(
            "message",
            ex.getReason() == null
                ? "Request failed"
                : ex.getReason()
        );

        return ResponseEntity

            .status(ex.getStatusCode())

            .body(response);

    }

    @ExceptionHandler(AuthenticationException.class)
    public ResponseEntity<Map<String, Object>>
            handleAuthenticationException(

                AuthenticationException ex) {

        return ResponseEntity

            .status(HttpStatus.UNAUTHORIZED)

            .body(Map.of(

                "status", 401,

                "message", "Invalid email or password"

            ));

    }

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, Object>>
            handleDataIntegrityException(

                DataIntegrityViolationException ex) {

        return ResponseEntity

            .status(HttpStatus.CONFLICT)

            .body(Map.of(

                "status", 409,

                "message", "Data conflicts with an existing record"

            ));

    }
}