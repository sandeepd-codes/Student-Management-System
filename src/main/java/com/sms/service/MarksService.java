package com.sms.service;

import com.sms.dto.MarksRequest;
import com.sms.dto.MarksResponse;
import com.sms.entity.Marks;
import com.sms.entity.Student;
import com.sms.repository.MarksRepository;
import com.sms.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MarksService {

    private final MarksRepository marksRepository;
    private final StudentRepository studentRepository;

    public MarksService(MarksRepository marksRepository,
                        StudentRepository studentRepository) {
        this.marksRepository = marksRepository;
        this.studentRepository = studentRepository;
    }

    public MarksResponse addMarks(MarksRequest request) {
        Marks marks = new Marks();
        marks.setStudentId(request.getStudentId());
        marks.setSubject(request.getSubject());
        marks.setMarks(request.getMarks());
        String grade = request.getGrade();
        marks.setGrade(grade != null && !grade.isBlank() ? grade : calculateGrade(request.getMarks()));

        Marks saved = marksRepository.save(marks);
        return mapToResponse(saved);
    }

    public MarksResponse updateMarks(Long id, MarksRequest request) {
        Marks marks = marksRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Marks not found with id: " + id));

        marks.setStudentId(request.getStudentId());
        marks.setSubject(request.getSubject());
        marks.setMarks(request.getMarks());
        String grade = request.getGrade();
        marks.setGrade(grade != null && !grade.isBlank() ? grade : calculateGrade(request.getMarks()));

        Marks updated = marksRepository.save(marks);
        return mapToResponse(updated);
    }

    public List<MarksResponse> getMarksByStudent(Long studentId) {
        List<Marks> marksList = marksRepository.findByStudentId(studentId);

        String studentName = "Unknown";
        try {
            Student student = studentRepository.findById(studentId).orElse(null);
            if (student != null) {
                studentName = student.getFirstName() + " " + student.getLastName();
            }
        } catch (Exception e) {
            studentName = "Unknown";
        }

        final String name = studentName;

        return marksList.stream().map(m -> {
            MarksResponse response = mapToResponse(m);
            response.setStudentName(name);
            return response;
        }).collect(Collectors.toList());
    }

    private String calculateGrade(Double marks) {
        if (marks >= 90) return "A+";
        if (marks >= 80) return "A";
        if (marks >= 70) return "B+";
        if (marks >= 60) return "B";
        if (marks >= 50) return "C";
        if (marks >= 40) return "D";
        return "F";
    }

    private MarksResponse mapToResponse(Marks marks) {
        MarksResponse response = new MarksResponse();
        response.setId(marks.getId());
        response.setStudentId(marks.getStudentId());
        response.setSubject(marks.getSubject());
        response.setMarks(marks.getMarks());
        response.setGrade(marks.getGrade());
        return response;
    }
}
