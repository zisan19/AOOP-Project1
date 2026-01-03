package com.aibasedresumechecker.controller;

import com.aibasedresumechecker.entity.Resume;
import com.aibasedresumechecker.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/resumes")
public class ResumeController {
    @Autowired
    private ResumeService service;

    @GetMapping
    public List<Resume> getAllResumes() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Resume> getResumeById(@PathVariable Long id) {
        Optional<Resume> resume = service.findById(id);
        return resume.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public Resume createResume(@RequestBody Resume resume) {
        return service.save(resume);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Resume> updateResume(@PathVariable Long id, @RequestBody Resume resumeDetails) {
        Optional<Resume> optionalResume = service.findById(id);
        if (optionalResume.isPresent()) {
            Resume resume = optionalResume.get();
            resume.setFileName(resumeDetails.getFileName());
            resume.setContent(resumeDetails.getContent());
            return ResponseEntity.ok(service.save(resume));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteResume(@PathVariable Long id) {
        if (service.findById(id).isPresent()) {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}