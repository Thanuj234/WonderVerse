package com.wonderverse.controller;
import com.wonderverse.service.OtpService;
import com.wonderverse.service.OtpService.Purpose;
import com.wonderverse.dto.*;
import com.wonderverse.repository.UserRepository;
import com.wonderverse.security.JWTService;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.Map;
import java.nio.charset.StandardCharsets;
@RestController @RequestMapping("/api/auth/otp")
public class OtpController {
 private final OtpService otp; private final UserRepository users; private final PasswordEncoder encoder; private final JWTService jwt;
 public OtpController(OtpService otp,UserRepository users,PasswordEncoder encoder,JWTService jwt){this.otp=otp;this.users=users;this.encoder=encoder;this.jwt=jwt;}
 public record Send(@NotBlank @Email @Size(max=150) String email,@NotNull Purpose purpose){}
 public record Verify(@NotBlank @Email @Size(max=150) String email,@NotBlank @Pattern(regexp="[0-9]{6}") String otp){}
 public record Reset(@NotBlank @Email @Size(max=150) String email,@NotBlank @Pattern(regexp="[0-9]{6}") String otp,@NotBlank @Size(min=8,max=72) String password){}
 @PostMapping("/send") public Map<String,String> send(@Valid @RequestBody Send r){otp.send(r.email(),r.purpose());return Map.of("message","If eligible, a code has been sent.");}
 @PostMapping("/login") public AuthResponse login(@Valid @RequestBody Verify r){otp.verify(r.email(),Purpose.LOGIN,r.otp());var u=users.findByEmail(OtpService.normalize(r.email())).orElseThrow(()->new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid code"));var details=org.springframework.security.core.userdetails.User.withUsername(u.getEmail()).password(u.getPassword()).roles(u.getRole().name()).build();return new AuthResponse("Login successful",jwt.generateToken(details),UserResponse.fromUser(u));}
 @PostMapping("/reset") public Map<String,String> reset(@Valid @RequestBody Reset r){if(r.password().getBytes(StandardCharsets.UTF_8).length>72)throw new ResponseStatusException(HttpStatus.BAD_REQUEST,"Password too long");otp.verify(r.email(),Purpose.RESET,r.otp());var u=users.findByEmail(OtpService.normalize(r.email())).orElseThrow(()->new ResponseStatusException(HttpStatus.BAD_REQUEST,"Invalid code"));u.setPassword(encoder.encode(r.password()));users.save(u);return Map.of("message","Password reset successful");}
}
