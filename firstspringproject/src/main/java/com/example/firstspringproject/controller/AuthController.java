package com.example.firstspringproject.controller;

import com.example.firstspringproject.dto.AuthResponse;
import com.example.firstspringproject.dto.SigninRequest;
import com.example.firstspringproject.dto.SignupRequest;
import com.example.firstspringproject.entity.User;
import com.example.firstspringproject.repository.UserRepository;
import com.example.firstspringproject.util.PasswordUtil;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository userRepository;

    @PostMapping("/signup")
    public ResponseEntity<?> registerUser(@Valid @RequestBody SignupRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            return ResponseEntity
                    .badRequest()
                    .body(Map.of("error", "Username '" + request.getUsername() + "' is already taken!"));
        }

        if (userRepository.existsByEmail(request.getEmail())) {
            return ResponseEntity
                    .badRequest()
                    .body(Map.of("error", "Email '" + request.getEmail() + "' is already in use!"));
        }

        // Hash the password
        String hashedPassword = PasswordUtil.hashPassword(request.getPassword());

        // Create user entity
        User user = new User(
                request.getUsername(),
                hashedPassword,
                request.getEmail(),
                request.getFullName()
        );

        userRepository.save(user);

        // Generate a mock session token
        String token = UUID.randomUUID().toString();

        return ResponseEntity.ok(new AuthResponse(
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                token
        ));
    }

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@Valid @RequestBody SigninRequest request) {
        User user = userRepository.findByUsername(request.getUsername())
                .orElse(null);

        if (user == null) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid username or password!"));
        }

        // Verify password hash
        if (!PasswordUtil.checkPassword(request.getPassword(), user.getPassword())) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Invalid username or password!"));
        }

        // Generate session token
        String token = UUID.randomUUID().toString();

        return ResponseEntity.ok(new AuthResponse(
                user.getUsername(),
                user.getEmail(),
                user.getFullName(),
                token
        ));
    }
}
