package com.college.complaintsystem.service;

import com.college.complaintsystem.entity.User;
import com.college.complaintsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    // User account create panna indha method use aagum
    public User registerUser(User user) {
        // Real project-la inga password encode pannanum (Security step-la adhai parppom)
        return userRepository.save(user);
    }

    // Email vachu user-ah check panna
    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }
}