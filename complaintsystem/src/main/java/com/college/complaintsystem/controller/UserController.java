package com.college.complaintsystem.controller;

import com.college.complaintsystem.entity.User;
import com.college.complaintsystem.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Frontend kooda connect panna easy-ah irukum
public class UserController {

    @Autowired
    private UserService userService;

    // User Register API Endpoint
    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody User user) {
        return ResponseEntity.ok(userService.registerUser(user));
    }

    // User Login API Endpoint (Simple version for testing)
    @PostMapping("/login")
    public ResponseEntity<String> loginUser(@RequestBody User loginDetails) {
        Optional<User> user = userService.getUserByEmail(loginDetails.getEmail());
        if (user.isPresent() && user.get().getPassword().equals(loginDetails.getPassword())) {
            return ResponseEntity.ok("Login Successful! Role: " + user.get().getRole());
        }
        return ResponseEntity.status(401).body("Invalid Email or Password");
    }
}