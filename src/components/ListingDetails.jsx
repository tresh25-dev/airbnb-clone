import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./ListingDetails.css";

const ListingDetails = () => {
  const location = useLocation();
  const listing = location.state;
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [showCalendar, setShowCalendar] = useState(false);
  const [bookingDate, setBookingDate] = useState("");

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [reviewerName, setReviewerName] = useState("");
  const [reviews, setReviews] = useState([
    { name: "Sophie D.", rating: 5, text: "This apartment was perfect! Super cozy and close to everything." },
    { name: "Marcus V.", rating: 4, text: "Clean and stylish, though the stairs were a bit much 😅." },
    { name: "Amira L.", rating: 5, text: "Loved the location. Very quiet and peaceful." },
    { name: "John P.", rating: 4, text: "Well furnished, great value for the price!" },
    { name: "Elena R.", rating: 5, text: "Felt like a local in Paris. Would 100% book again." },
    { name: "Tariq M.", rating: 4, text: "Everything was smooth, host was responsive and kind." },
    { name: "Chioma E.", rating: 5, text: "Spotless and well-decorated. Felt luxurious!" },
    { name: "Lucas F.", rating: 4, text: "Minor wifi issues, but otherwise an amazing stay." },
  ]);

  const openModal = (index) => setSelectedImageIndex(index);
  const closeModal = () => setSelectedImageIndex(null);
  const goNext = () => setSelectedImageIndex((prev) => (prev === listing.images.length - 1 ? 0 : prev + 1));
  const goPrev = () => setSelectedImageIndex((prev) => (prev === 0 ? listing.images.length - 1 : prev - 1));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (selectedImageIndex !== null) {
        if (e.key === "Escape") closeModal();
        if (e.key === "ArrowRight") goNext();
        if (e.key === "ArrowLeft") goPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex]);

  const submitReview = () => {
    if (rating > 0 && reviewerName.trim() && reviewText.trim()) {
      setReviews([{ name: reviewerName, rating, text: reviewText }, ...reviews]);
      setRating(0);
      setHoverRating(0);
      setReviewText("");
      setReviewerName("");
    } else {
      alert("Please fill in your name, review, and select a rating.");
    }
  };

  return (
    <div className="details-container">
      <h1>{listing.title}</h1>
      <p className="listing-description">{listing.description}</p>

      {listing.images && listing.images.length > 0 && (
        <div className="gallery">
          {listing.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Listing Image ${index + 1}`}
              className="gallery-img fade-in"
              onClick={() => openModal(index)}
            />
          ))}
        </div>
      )}

      {selectedImageIndex !== null && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="modal-close" onClick={closeModal}>
              &times;
            </button>
            <button className="modal-arrow left" onClick={goPrev}>
              &#10094;
            </button>
            <img src={listing.images[selectedImageIndex]} alt="Fullscreen View" className="modal-img" />
            <button className="modal-arrow right" onClick={goNext}>
              &#10095;
            </button>
          </div>
        </div>
      )}

      <div className="booking-section">
        <button className="book-btn" onClick={() => setShowCalendar(true)}>
          Book Now
        </button>

        {showCalendar && (
          <div className="calendar-wrapper">
            <label htmlFor="booking-date">Select your check-in date:</label>
            <input
              type="date"
              id="booking-date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="calendar-input"
            />
            <button
              className="submit-review"
              onClick={() => {
                if (!bookingDate) {
                  alert("Please select a booking date.");
                  return;
                }
                navigate("/payment", {
                  state: {
                    title: listing.title,
                    price: listing.price,
                    date: bookingDate,
                  },
                  replace: true,
                });
              }}
            >
              Continue to Payment
            </button>
          </div>
        )}
      </div>

      <div className="reviews-section">
        <h2 className="reviews-heading">Leave a Review</h2>

        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((star) => (
            <span
              key={star}
              className={`star ${hoverRating >= star || rating >= star ? "filled" : ""}`}
              onClick={() => setRating(star)}
              onMouseEnter={() => setHoverRating(star)}
              onMouseLeave={() => setHoverRating(0)}
            >
              ★
            </span>
          ))}
        </div>

        <input
          type="text"
          className="review-input"
          placeholder="Your name"
          value={reviewerName}
          onChange={(e) => setReviewerName(e.target.value)}
        />
        <textarea
          className="review-textarea"
          placeholder="Write your review here..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        ></textarea>
        <button className="submit-review" onClick={submitReview}>
          Submit Review
        </button>

        <h2 className="reviews-heading">What Guests Are Saying</h2>
        {reviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-header">
              <span className="reviewer-name">{review.name}</span>
              <span className="review-stars">
                {"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}
              </span>
            </div>
            <p className="review-text">{review.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ListingDetails;
