package com.sms.service;

import com.sms.dto.AttendanceRequest;
import com.sms.dto.AttendanceResponse;
import com.sms.entity.Attendance;
import com.sms.entity.Student;
import com.sms.repository.AttendanceRepository;
import com.sms.repository.StudentRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final StudentRepository studentRepository;

    public AttendanceService(AttendanceRepository attendanceRepository,
                             StudentRepository studentRepository) {
        this.attendanceRepository = attendanceRepository;
        this.studentRepository = studentRepository;
    }

    public AttendanceResponse markAttendance(AttendanceRequest request) {
        Attendance attendance = new Attendance();
        attendance.setStudentId(request.getStudentId());
        attendance.setDate(request.getDate());
        attendance.setStatus(request.getStatus());
        attendance.setCreatedAt(LocalDateTime.now());

        Attendance saved = attendanceRepository.save(attendance);
        return mapToResponse(saved);
    }

    public List<AttendanceResponse> getAttendanceByStudent(Long studentId) {
        List<Attendance> attendanceList = attendanceRepository.findByStudentId(studentId);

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

        return attendanceList.stream().map(a -> {
            AttendanceResponse response = mapToResponse(a);
            response.setStudentName(name);
            return response;
        }).collect(Collectors.toList());
    }

    private AttendanceResponse mapToResponse(Attendance attendance) {
        AttendanceResponse response = new AttendanceResponse();
        response.setId(attendance.getId());
        response.setStudentId(attendance.getStudentId());
        response.setDate(attendance.getDate());
        response.setStatus(attendance.getStatus());
        response.setCreatedAt(attendance.getCreatedAt());
        return response;
    }
}
