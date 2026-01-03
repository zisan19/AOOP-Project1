package com.aibasedresumechecker.controller;

import com.aibasedresumechecker.entity.ResumeAnalysis;
import com.aibasedresumechecker.service.ResumeAnalysisService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/analyses")
public class ResumeAnalysisController {
    @Autowired
    private ResumeAnalysisService service;

    @GetMapping
    public List<ResumeAnalysis> getAllAnalyses() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ResumeAnalysis> getAnalysisById(@PathVariable Long id) {
        Optional<ResumeAnalysis> analysis = service.findById(id);
        return analysis.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResumeAnalysis createAnalysis(@RequestBody ResumeAnalysis analysis) {
        return service.save(analysis);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ResumeAnalysis> updateAnalysis(@PathVariable Long id, @RequestBody ResumeAnalysis analysisDetails) {
        Optional<ResumeAnalysis> optionalAnalysis = service.findById(id);
        if (optionalAnalysis.isPresent()) {
            ResumeAnalysis analysis = optionalAnalysis.get();
            analysis.setAnalysisResult(analysisDetails.getAnalysisResult());
            analysis.setScore(analysisDetails.getScore());
            analysis.setResume(analysisDetails.getResume());
            return ResponseEntity.ok(service.save(analysis));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAnalysis(@PathVariable Long id) {
        if (service.findById(id).isPresent()) {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}