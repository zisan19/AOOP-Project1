package com.aibasedresumechecker.service;

import com.aibasedresumechecker.entity.Resume;
import com.aibasedresumechecker.repository.ResumeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class ResumeService {
    @Autowired
    private ResumeRepository repository;

    public List<Resume> findAll() {
        return repository.findAll();
    }

    public Optional<Resume> findById(Long id) {
        return repository.findById(id);
    }

    public Resume save(Resume resume) {
        return repository.save(resume);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}