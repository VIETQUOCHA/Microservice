package com.example.UserService.service;

import com.example.UserService.entity.User;
import com.example.UserService.repository.UserRepository;
import jakarta.servlet.http.HttpSession;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class AuthService {

    private final UserRepository userRepo;
    private final PasswordEncoder encoder;

    public AuthService(UserRepository userRepo, PasswordEncoder encoder) {
        this.userRepo = userRepo;
        this.encoder = encoder;
    }

    /* REGISTER */
    public ResponseEntity<?> register(String username, String password, String email) {
        if (userRepo.findByUsername(username).isPresent()) {
            return ResponseEntity.status(409).body("exists");
        }

        User u = new User();
        u.setUsername(username);
        u.setPassword(encoder.encode(password));
        u.setEmail(email);

        userRepo.save(u);
        return ResponseEntity.ok(Map.of("status", "ok"));
    }

    /* LOGIN */
    public ResponseEntity<?> login(String username, String password, HttpSession session) {

        var userOpt = userRepo.findByUsername(username);

        if (userOpt.isEmpty() || !encoder.matches(password, userOpt.get().getPassword())) {
            return ResponseEntity.status(401).body(Map.of("error", "invalid"));
        }

        session.setAttribute("user", userOpt.get().getUsername());
        return ResponseEntity.ok(Map.of(
                "status", "ok",
                "username", userOpt.get().getUsername()
        ));
    }

    /* LOGOUT */
    public ResponseEntity<?> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(Map.of("status", "logged out"));
    }

    /* ME */
    public ResponseEntity<?> getCurrentUser(HttpSession session) {
        Object u = session.getAttribute("user");
        if (u == null) {
            return ResponseEntity.status(401).body(Map.of("error", "not auth"));
        }

        return ResponseEntity.ok(Map.of("username", u));
    }
}
