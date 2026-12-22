import type { BookModel } from "../../../models/BookModel";
import { useAuth } from "../../../auth/AuthContext";
import { useEffect, useState } from "react";
import { bookService } from "../../../services/bookService";
interface CheckOutBoxProps {
  book: BookModel;
  onBookUpdate: (book: BookModel) => void;
}
export const CheckoutBox: React.FC<CheckOutBoxProps> = ({
  book,
  onBookUpdate,
}) => {
  const { isAuthenticated, login, initialized } = useAuth();
  const [isLoading, setIsloading] = useState(false);
  const [isChecking, setIsChecking] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isCheckedOut, setIsCheckedOut] = useState(false);

  const totalCopies = book?.copies ?? 0;
  const availableCopies = book?.copiesAvailable ?? 0;
  const checkedOutCopies = totalCopies - availableCopies;

  useEffect(() => {
    const checkExisitngCheckout = async () => {
      if (!initialized || !book?.id) {
        return;
      }
      if (!isAuthenticated) {
        setIsCheckedOut(false);
        setIsChecking(false);
        return;
      }
      try {
        const statusResponse = await bookService.checkoutStatus(
          book?.id.toString(),
        );
        setIsCheckedOut(statusResponse.isCheckedOut);
      } catch (error) {
        setIsCheckedOut(false);
      } finally {
        setIsChecking(false);
      }
    };
    checkExisitngCheckout();
  }, [initialized, isAuthenticated, book?.id]);
  const handleCheckout = async () => {
    if (!book?.id) {
      setError("Book info is missing");
      return;
    }
    setIsloading(true);
    setError(null);
    try {
      const updateBook = await bookService.checkoutBook(book?.id.toString());
      onBookUpdate(updateBook);
      setIsCheckedOut(true);
    } catch (error) {
      const errorMsg =
        error instanceof Error ? error.message : "Failed to checkout book";
      if (errorMsg.includes("already checked out")) {
        setIsCheckedOut(false);
        setError(null);
      } else {
        setError(errorMsg);
      }
    } finally {
      setIsloading(false);
    }
  };
  return (
    <div className="card d-flex mt-5 mb-5 col-12 col-lg-3">
      <div className="card-body container">
        <div className="mt-3">
          <p>
            <b>
              {checkedOutCopies}/ {totalCopies}
            </b>
            {} books checked out
          </p>
          <hr />
          {availableCopies > 0 ? (
            <h4 className="text-success">Available</h4>
          ) : (
            <h4 className="text-danger">Waitlisted</h4>
          )}
          <div className="row">
            <p className="col-6 lead">
              <b>{totalCopies ?? 0}</b> copies
            </p>
            <p className="col-6 lead">
              <b>{availableCopies ?? 0}</b> available
            </p>
          </div>
        </div>
        {/* <Link to="#" className="btn btn-success btn-lg">
          Sign in
        </Link> */}
        {error && (
          <div className="alert alert-danger" role="alert">
            <strong>Error: </strong>
            {error}
          </div>
        )}
        {!initialized || !book?.id ? (
          <button className="btn btn-secondary">
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
            Loading...
          </button>
        ) : !isAuthenticated ? (
          <button className="btn btn-success btn-lg" onClick={login}>
            Sign in to Checkout
          </button>
        ) : isChecking ? (
          <button className="btn btn-secondary btn-lg" disabled>
            <span
              className="spinner-border spinner-border-sm me-2"
              role="status"
              aria-hidden="true"
            ></span>
            Checking Status...
          </button>
        ) : isCheckedOut ? (
          <div className="alert alert-succcess text-center " role="alert">
            <i className="fas fa-check-circle me-2"></i>
            <strong>Book Checked out</strong>
            <br />
            <small className="text-muted">
              You have successfully checked out this book
            </small>
          </div>
        ) : (
          <button
            className={` btn btn-lg ${availableCopies > 0 ? "btn-success" : "btn-warning"}`}
            onClick={handleCheckout}
          >
            {isLoading
              ? "Checking out"
              : availableCopies > 0
                ? "Checkout Books"
                : "join Wait List"}
          </button>
        )}
        <hr />
        <p className="mt-3 text-muted small">
          {!isAuthenticated
            ? "This number can change until the placing order is complte"
            : isCheckedOut
              ? "You can return the book from your account page"
              : "Book availability updates in real time"}
        </p>
        {!isAuthenticated && (
          <p className="text-muted small">
            Sign in to Checkout books and leave reviews
          </p>
        )}
      </div>
    </div>
  );
};
