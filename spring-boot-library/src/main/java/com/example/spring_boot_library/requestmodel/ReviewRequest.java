package com.example.spring_boot_library.requestmodel;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ReviewRequest {
    @NotNull(message = "Rating is required")
    @DecimalMin(value = "0.0", message ="Rating must be greater than 0")
    @DecimalMax(value = "5.0", message = "Rating must be less than 5")
    private Double rating;
    @NotNull(message = "BookId is required")
    private Long bookId;
    @Size(max = 1000, message = "Review Description must be at most 1000 characters")
    private String reviewDescription;
    public ReviewRequest(){}

    public Double getRating() {
        return rating;
    }

    public void setRating(Double rating) {
        this.rating = rating;
    }

    public Long getBookId() {
        return bookId;
    }

    public void setBookId(Long bookId) {
        this.bookId = bookId;
    }

    public String getReviewDescription() {
        return reviewDescription;
    }

    public void setReviewDescription(String reviewDescription) {
        this.reviewDescription = reviewDescription;
    }

    public ReviewRequest(Double rating, Long bookId, String reviewDescription){
        this.rating=rating;
        this.bookId=bookId;
        this.reviewDescription=reviewDescription;
    }
}
