package com.example.spring_boot_library.repository;

import com.example.spring_boot_library.entity.Review;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ReviewRepository extends JpaRepository<Review, Long> {
    Page<Review> findByBookId(Long bookId, Pageable pageable);
    boolean existsByUserEmailAndBookId(String userEmail, Long bookId);
    @Query("SELECT AVG(r.rating) FROM Review r where r.bookId= :bookId")
    Double findAvgRatingByBookId(@Param("bookId") Long bookId);
}
