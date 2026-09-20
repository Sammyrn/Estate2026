import { Link } from "react-router-dom";
import { useState } from "react";
import "./ShortStayCard.css";

const ShortStayCard = ({ item, layoutMode = "vertical" }) => {
  const [isLiked, setIsLiked] = useState(false);
  const imgSrc = item?.images?.length ? item.images[0] : "/house.jpeg";

  const bedrooms = Number(item?.bedrooms) || 0;
  const bathrooms = Number(item?.bathrooms) || 0;
  const maxGuests = Number(item?.maxGuests) || 0;
  const numericPrice = Number(String(item?.nightlyRate || "0").replace(/[^\d.]/g, ""));
  const formattedPrice = Number.isFinite(numericPrice) ? numericPrice.toLocaleString() : item?.nightlyRate || "0";
  const locationText = item?.address || item?.location || "Location unavailable";
  const ratingValue = Number(item?.rating) || 4.9;

  return (
    <Link
      to={`/stay/${item.id}`}
      className={`staybay-card ${layoutMode === "horizontal" ? "horizontal-desktop" : ""}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="staybay-img-wrap">
        <img src={imgSrc} className="staybay-img" alt={item.name} />
        <span className="staybay-badge">StayBay Verified</span>

        <button
          type="button"
          className="staybay-fav-btn"
          aria-label="Save item to wishlist"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsLiked((prev) => !prev);
          }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={isLiked ? "#ef4444" : "none"}
            stroke={isLiked ? "#ef4444" : "#64748b"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78Z" />
          </svg>
        </button>
      </div>

      <div className="staybay-details">
        <div className="staybay-price-row">
          <p className="staybay-price">
            ₦<span>{formattedPrice}</span>
            <small> / night</small>
          </p>

          <div className="staybay-rating" aria-label="Rated 4.9 stars">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#fbbf24" stroke="#fbbf24" strokeWidth="1" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
            <span>{ratingValue.toFixed(1)}</span>
          </div>
        </div>

        <h4>{item?.name || "Stay listing"}</h4>

        <p className="staybay-location">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0Z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          <span>{locationText}</span>
        </p>

        <div className="staybay-meta">
          <div className="staybay-meta-item">
            <span>Bedrooms</span>
            <strong>{bedrooms > 0 ? `${bedrooms} Bed` : "Studio"}</strong>
          </div>
          <div className="staybay-meta-item">
            <span>Bathrooms</span>
            <strong>{bathrooms > 0 ? `${bathrooms} Bath` : "1 Bath"}</strong>
          </div>
          <div className="staybay-meta-item">
            <span>Capacity</span>
            <strong>{maxGuests > 0 ? `Up to ${maxGuests}` : "Flexible"}</strong>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ShortStayCard;
