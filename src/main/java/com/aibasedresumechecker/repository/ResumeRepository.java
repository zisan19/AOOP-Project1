package com.aibasedresumechecker.repository;

import com.aibasedresumechecker.entity.Resume;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ResumeRepository extends JpaRepository<Resume, Long> {
}