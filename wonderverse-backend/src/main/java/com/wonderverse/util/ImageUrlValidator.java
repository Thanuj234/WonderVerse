package com.wonderverse.util;

import java.net.URI;

import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

public final class ImageUrlValidator {

    private ImageUrlValidator() {
    }

    public static String validate(String value) {

        if (value == null || value.isBlank()) {
            return null;
        }

        String url = value.trim();

        try {

            URI uri = URI.create(url);

            boolean validHttps =
                "https".equalsIgnoreCase(uri.getScheme())
                && uri.getHost() != null
                && uri.getUserInfo() == null;

            boolean validLocalMedia =
                "http".equalsIgnoreCase(uri.getScheme())
                && "localhost".equalsIgnoreCase(uri.getHost())
                && uri.getPort() == 8080
                && uri.getUserInfo() == null
                && uri.getQuery() == null
                && uri.getFragment() == null
                && uri.getPath() != null
                && uri.getPath().matches(
                    "/media/[a-fA-F0-9-]{36}\\.(jpg|png)"
                );

            if (url.length() > 1000 ||
                (!validHttps && !validLocalMedia)) {

                throw new IllegalArgumentException();
            }

            return url;

        } catch (IllegalArgumentException exception) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Please provide a valid HTTPS or uploaded image URL."
            );
        }
    }
}