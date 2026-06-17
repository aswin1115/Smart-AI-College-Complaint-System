package com.college.complaintsystem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.security.servlet.SecurityAutoConfiguration;

// Inga (exclude = SecurityAutoConfiguration.class) ah add pannunga
@SpringBootApplication(exclude = { SecurityAutoConfiguration.class })
public class ComplaintsystemApplication {

    public static void main(String[] args) {
        SpringApplication.run(ComplaintsystemApplication.class, args);
    }
}