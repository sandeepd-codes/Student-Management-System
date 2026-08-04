package com.sms.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class MarksResponse {

    private Long id;
    private Long studentId;
    private String subject;
    private Double marks;
    private String grade;
    private String studentName;
}
