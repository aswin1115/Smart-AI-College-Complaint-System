package com.college.complaintsystem.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.college.complaintsystem.ai.ComplaintAiService;
import com.college.complaintsystem.entity.Complaint;
import com.college.complaintsystem.repository.ComplaintRepository;

@Service
public class ComplaintService {

    @Autowired
    private ComplaintRepository complaintRepository;

    @Autowired
    private ComplaintAiService complaintAiService; // AI Engine Injection

    // Complaint-ah database-la save panna & AI Predict panna
    public Complaint submitComplaint(Complaint complaint) {
        try {
            // 1. Student ezhudhuna description-ah AI-ku anuporom
            String aiResult = complaintAiService.classifyComplaint(complaint.getDescription());
            
            // 2. AI kita irundhu varra output format: HOSTEL|HIGH
            if (aiResult != null && aiResult.contains("|")) {
                String[] parts = aiResult.split("\\|");
                complaint.setCategory(parts[0].trim()); // Category set panrom
                complaint.setPriority(parts[1].trim()); // Priority set panrom
            }
        } catch (Exception e) {
            // Oruvelai AI offline-la irundha, safety-ku namba default fields set panrom
            System.out.println("AI Connection Error: " + e.getMessage());
            complaint.setCategory("OTHER");
            complaint.setPriority("MEDIUM");
        }

        // 3. Automated data-voda final-ah DB-la save panrom
        return complaintRepository.save(complaint);
    }

    // Ella complaints-ahyum list panni parikka (For Admin)
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }
}