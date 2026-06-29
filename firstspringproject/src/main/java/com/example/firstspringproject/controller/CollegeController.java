package com.example.firstspringproject.controller;

import com.example.firstspringproject.dto.*;
import com.example.firstspringproject.service.CollegeService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class CollegeController {

    @Autowired
    private CollegeService collegeService;

    @PostMapping("/predict")
    public ResponseEntity<List<PredictionResponse>> predictColleges(@Valid @RequestBody PredictionRequest request) {
        List<PredictionResponse> predictions = collegeService.predictColleges(request);
        return ResponseEntity.ok(predictions);
    }

    @GetMapping("/colleges/{id}")
    public ResponseEntity<CollegeDetailsDTO> getCollegeDetails(@PathVariable Integer id) {
        CollegeDetailsDTO details = collegeService.getCollegeDetails(id);
        if (details == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(details);
    }

    @GetMapping("/colleges")
    public ResponseEntity<Map<String, Object>> searchColleges(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String branch,
            @RequestParam(required = false) String district,
            @RequestParam(required = false) String type,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "sno") String sortBy,
            @RequestParam(defaultValue = "asc") String sortDir) {

        Map<String, Object> result = collegeService.searchColleges(query, branch, district, type, page, size, sortBy, sortDir);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/districts")
    public ResponseEntity<List<String>> getDistricts() {
        List<String> districts = collegeService.getDistricts();
        return ResponseEntity.ok(districts);
    }

    @GetMapping("/branches")
    public ResponseEntity<List<String>> getBranches() {
        List<String> branches = collegeService.getBranches();
        return ResponseEntity.ok(branches);
    }

    @GetMapping("/stats")
    public ResponseEntity<StatsResponse> getStats() {
        StatsResponse stats = collegeService.getStats();
        return ResponseEntity.ok(stats);
    }

    @PostMapping("/admin/refresh")
    public ResponseEntity<String> refreshCache() {
        collegeService.refreshCache();
        return ResponseEntity.ok("Cache refreshed successfully");
    }
}
