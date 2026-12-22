import type { BookModel } from "../models/BookModel";
import type { ReviewModel } from "../models/ReviewModel";
import { fetchWithAuth } from "./fetchWithAuth";
const baseUrl = import.meta.env.VITE_API_BASE_URL;
interface BookResponse {
  content: BookModel[];
  page: {
    totalElements: number;
    totalPages: number;
  };
}
interface ReviewResponse {
  content: ReviewModel[];
  page: {
    totalElements: number;
    totalPages: number;
  };
}
interface ReviewRequest {
  bookId: number;
  rating: number;
  reviewDescription?: string;
}

export const bookService = {
  //all services
  async getbooks(pageNo: number, pageSize: number): Promise<BookResponse> {
    const response = await fetch(
      `${baseUrl}/books?pageNo=${pageNo}&pageSize=${pageSize}`,
    );
    if (!response.ok) {
      throw new Error("failed to fetch books");
    }
    return await response.json();
  },
  async searchBooksByTitle(
    title: string,
    pageNo: number,
    pageSize: number,
  ): Promise<BookResponse> {
    const response = await fetch(
      `${baseUrl}/books/search/title?title=${title}&pageNo=${pageNo}&pageSize=${pageSize}`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch book titles");
    }
    return await response.json();
  },
  async searchBooksByCategory(
    category: string,
    pageNo: number,
    pageSize: number,
  ): Promise<BookResponse> {
    const response = await fetch(
      `${baseUrl}/books/search/category?category=${category}&pageNo=${pageNo}&pageSize=${pageSize}`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch books by categories");
    }
    return await response.json();
  },
  async getBookById(id: string): Promise<BookModel> {
    const response = await fetch(`${baseUrl}/books/${id}`);
    if (!response.ok) {
      throw new Error("Failed to Fetch Book by id");
    }
    return response.json();
  },
  async getGetBookReviewsById(
    bookId: string,
    pageNo: number = 0,
    pageSize: number = 3,
  ): Promise<ReviewResponse> {
    const response = await fetch(
      `${baseUrl}/reviews/book/${bookId}?pageNo=${pageNo}&pageSize=${pageSize}`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch book reviews");
    }
    return response.json();
  },
  async createReview(reviewRequest: ReviewRequest): Promise<ReviewModel> {
    const response = await fetchWithAuth(`${baseUrl}/reviews`, {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(reviewRequest),
    });
    if (!response.ok) {
      throw new Error("Faild to create review");
    }
    return response.json();
  },
  async getBookAvgRating(bookId: string): Promise<number> {
    const response = await fetch(
      `${baseUrl}/reviews/book/${bookId}/average-rating`,
    );
    if (!response.ok) {
      throw new Error("Failed to fetch average review");
    }
    return response.json();
  },
  async checkoutBook(bookId: string): Promise<BookModel> {
    const response = await fetchWithAuth(`${baseUrl}/checkouts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ bookId: parseInt(bookId) }),
    });
    if (!response.ok) {
      throw new Error("Failed to checkout book");
    }
    return response.json();
  },
  async checkoutStatus(bookId: string): Promise<{ isCheckedOut: boolean }> {
    const response = await fetchWithAuth(
      `${baseUrl}/checkouts/status/${bookId}`,
    );
    if (!response.ok) {
      throw new Error("Failed to find checkout status");
    }
    return response.json();
  },
};
