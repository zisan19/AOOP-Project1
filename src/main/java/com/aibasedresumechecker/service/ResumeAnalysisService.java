package com.aibasedresumechecker.service;

import com.aibasedresumechecker.entity.ResumeAnalysis;
import com.aibasedresumechecker.repository.ResumeAnalysisRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ResumeAnalysisService {
    @Autowired
    private ResumeAnalysisRepository repository;

    public List<ResumeAnalysis> findAll() {
        return repository.findAll();
    }

    public Optional<ResumeAnalysis> findById(Long id) {
        return repository.findById(id);
    }

    public ResumeAnalysis save(ResumeAnalysis analysis) {
        return repository.save(analysis);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}