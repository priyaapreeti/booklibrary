package com.example.spring_boot_library.repository;

import com.example.spring_boot_library.entity.History;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface HistoryRepository extends JpaRepository<History, Long> {
    Page<History> findByUserEmailOrderByReturnDateDesc(String userEmail, Pageable pageable);
}
