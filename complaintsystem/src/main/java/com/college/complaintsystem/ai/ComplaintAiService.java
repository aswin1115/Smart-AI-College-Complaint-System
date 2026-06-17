package com.college.complaintsystem.ai;

import dev.langchain4j.service.SystemMessage;
import dev.langchain4j.service.UserMessage;
import dev.langchain4j.service.spring.AiService;

@AiService
public interface ComplaintAiService {

    @SystemMessage("""
        You are an advanced College Complaint Classifier AI. 
        Analyze the student's complaint text and strictly return the output in this format:
        CATEGORY|PRIORITY
        
        Allowed CATEGORY values: HOSTEL, ACADEMIC, INFRASTRUCTURE, OTHER
        Allowed PRIORITY values: LOW, MEDIUM, HIGH
        
        Example Output: HOSTEL|HIGH
        Do not include any other words, explanations, or punctuation. Just return the format.
    """)
    String classifyComplaint(@UserMessage String complaintText);
}