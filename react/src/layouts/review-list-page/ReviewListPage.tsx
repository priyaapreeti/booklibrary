import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import type { ReviewModel } from "../../models/ReviewModel";
import { bookService } from "../../services/bookService";
import { SpinnerLoading } from "../../components/SpinnerLoading";
import { Review } from "../../components/Review";
import { Pagination } from "../../components/Pagination";
import { useAuth } from "../../auth/AuthContext";
import { ReviewForm } from "../../components/ReviewForm";

export const ReviewListPage = () => {
  const REVIEW_PER_PAGE = 5;
  const { bookId } = useParams<{ bookId: string }>();
  const { isAuthenticated, user, login } = useAuth();
  const [reviews, setReviews] = useState<ReviewModel[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [httpError, setHttpError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalReviews, setTotalReviews] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [hasUserReviewed, setHasUserReviewed] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  useEffect(() => {
    const fetchdata = async () => {
      if (!bookId) {
        setHttpError("book id is required");
        setLoading(false);
        return;
      }
      try {
        setLoading(true);
        const pageNo = currentPage - 1;
        const reviewData = await bookService.getGetBookReviewsById(
          bookId,
          pageNo,
          REVIEW_PER_PAGE,
        );
        setReviews(reviewData.content);
        setTotalReviews(reviews.length);
        setTotalPages(reviewData.page.totalElements);
        setTotalPages(reviewData.page.totalPages);
        if (isAuthenticated && user?.email) {
          const userReview = reviewData.content.find(
            (review) => review.userEmail === user?.email,
          );
          setHasUserReviewed(!!userReview);
        }
        setLoading(false);
        window.scrollTo(0, 0);
      } catch (error) {
        setLoading(false);
        setHttpError(
          error instanceof Error ? error.message : "An error has occured",
        );
      }
    };
    fetchdata();
  }, [bookId, currentPage, isAuthenticated, refreshTrigger, user?.email]);
  const handleReviewsSubmitted = () => {
    setShowReviewForm(false);
    setHasUserReviewed(true);
    setCurrentPage(1);
    setRefreshTrigger((prev) => prev + 1);
  };
  const handleShowRefiewForm = () => {
    setShowReviewForm(true);
  };
  const handleCancelReview = () => {
    setShowReviewForm(false);
  };
  if (isLoading) return <SpinnerLoading />;
  if (httpError) return <div>{httpError}</div>;

  const indexOfFirstReview = (currentPage - 1) * REVIEW_PER_PAGE + 1;
  const lastItem = Math.min(currentPage * REVIEW_PER_PAGE, totalReviews);

  return (
    <div className="container mt-5">
      {/* Back Button */}
      <div className="row mb-4">
        <div className="col-12">
          <Link to={`/checkout/${bookId}`} className="btn btn-primary">
            Back to Book Details
          </Link>
        </div>
      </div>

      {/* Reviews Section */}
      <div className="row">
        <div className="col-12">
          <h3>All Reviews ({totalReviews})</h3>
          {isAuthenticated && !hasUserReviewed && !showReviewForm && (
            <div className="mb-4">
              <button
                onClick={handleShowRefiewForm}
                className="btn btn-primary"
              >
                {" "}
                Leave a Review
              </button>
            </div>
          )}
          {isAuthenticated && hasUserReviewed && (
            <div className="alert alert-info mb-4">
              You have already Reviewd this book
            </div>
          )}
          {!isAuthenticated && (
            <div className="btn btn-warning mb-4">
              <button
                onClick={login}
                className="btn btn-link p-0 text-decoration-none"
                style={{ fontSize: "inherit" }}
              >
                Sign In
              </button>{" "}
              to leave a review
            </div>
          )}
          {showReviewForm && bookId && (
            <ReviewForm
              bookId={bookId}
              onReviewSubmitted={handleReviewsSubmitted}
              onCancel={handleCancelReview}
            />
          )}
          {reviews.length > 0 ? (
            <>
              <p>
                {indexOfFirstReview} to {lastItem} of {totalReviews} Reviews
              </p>
              {reviews.map((item) => (
                <Review review={item} key={item.id} />
              ))}
              {totalPages > 1 && (
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  paginate={setCurrentPage}
                />
              )}
            </>
          ) : (
            <div className="m-3">
              <p className="lead">
                Currently there are no reviews for this book
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
