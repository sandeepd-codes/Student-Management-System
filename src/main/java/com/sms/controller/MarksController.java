package com.sms.controller;

import com.sms.dto.MarksRequest;
import com.sms.dto.MarksResponse;
import com.sms.service.MarksService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksService marksService;

    public MarksController(MarksService marksService) {
        this.marksService = marksService;
    }

    @PostMapping
    public ResponseEntity<MarksResponse> addMarks(@Valid @RequestBody MarksRequest request) {
        MarksResponse response = marksService.addMarks(request);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/{id}")
    public ResponseEntity<MarksResponse> updateMarks(@PathVariable Long id,
                                                     @Valid @RequestBody MarksRequest request) {
        MarksResponse response = marksService.updateMarks(id, request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/student/{studentId}")
    public ResponseEntity<List<MarksResponse>> getMarksByStudent(@PathVariable Long studentId) {
        List<MarksResponse> responses = marksService.getMarksByStudent(studentId);
        return ResponseEntity.ok(responses);
    }
}
