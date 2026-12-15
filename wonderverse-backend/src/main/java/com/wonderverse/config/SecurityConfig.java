package com.wonderverse.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;

import org.springframework.security.authentication
    .AuthenticationManager;

import org.springframework.security.authentication.dao
    .DaoAuthenticationProvider;

import org.springframework.security.config.annotation
    .authentication.configuration.AuthenticationConfiguration;

import org.springframework.security.config.annotation
    .web.builders.HttpSecurity;

import org.springframework.security.config.Customizer;

import org.springframework.security.config.http
    .SessionCreationPolicy;

import org.springframework.security.crypto.bcrypt
    .BCryptPasswordEncoder;

import org.springframework.security.crypto.password
    .PasswordEncoder;

import org.springframework.security.web.SecurityFilterChain;

import org.springframework.security.web.authentication
    .UsernamePasswordAuthenticationFilter;

import com.wonderverse.security.CustomUserDetailsService;
import com.wonderverse.security.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtFilter;

    private final CustomUserDetailsService userDetailsService;

    public SecurityConfig(
            JwtAuthenticationFilter jwtFilter,
            CustomUserDetailsService userDetailsService) {

        this.jwtFilter = jwtFilter;
        this.userDetailsService = userDetailsService;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {

        return new BCryptPasswordEncoder();
    }

    @Bean
    public DaoAuthenticationProvider authenticationProvider() {

        DaoAuthenticationProvider provider =
            new DaoAuthenticationProvider(userDetailsService);

        provider.setPasswordEncoder(passwordEncoder());

        return provider;
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration
    ) throws Exception {

        return configuration.getAuthenticationManager();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(
            HttpSecurity http
    ) throws Exception {

        http

            .cors(Customizer.withDefaults())

            .csrf(csrf -> csrf.disable())

            .formLogin(form -> form.disable())

            .httpBasic(basic -> basic.disable())

            .sessionManagement(session -> session
                .sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .exceptionHandling(exception -> exception

                .authenticationEntryPoint(
                    (request, response, authException) -> {

                        response.setStatus(401);

                        response.setContentType(
                            "application/json"
                        );

                        response.getWriter().write(
                            "{\"message\":\"Unauthorized\"}"
                        );
                    }
                )

                .accessDeniedHandler(
                    (request, response, deniedException) -> {

                        response.setStatus(403);

                        response.setContentType(
                            "application/json"
                        );

                        response.getWriter().write(
                            "{\"message\":\"Access denied\"}"
                        );
                    }
                )
            )

            .authorizeHttpRequests(auth -> auth

                .requestMatchers(
                    HttpMethod.OPTIONS, "/**"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.GET, "/api/health"
                ).permitAll()

                // Allow browsers to display public images
                .requestMatchers(
                    HttpMethod.GET, "/media/**"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.HEAD, "/media/**"
                ).permitAll()

                .requestMatchers(
                    HttpMethod.POST,
                    "/api/auth/register",
                    "/api/auth/login",
                    "/api/auth/otp/send", "/api/auth/otp/login", "/api/auth/otp/reset"
                ).permitAll()

                // Only authenticated users can upload
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/media/upload"
                ).authenticated()

                .requestMatchers("/api/admin/**")
                    .hasRole("ADMIN")

                .anyRequest().authenticated()
            )

            .authenticationProvider(
                authenticationProvider()
            )

            .addFilterBefore(
                jwtFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }
}