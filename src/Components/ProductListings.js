import "./ProductListings.css";
import listings from "../data/listings.json";
import { useNavigate } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
// import { Icon } from "../assets/Icon";
import ListingCard from "./ListingCard";
import useFilterStore from "../store/useFilterStore";
import { propertyStatuses } from "../data/listingsInfo";

const featuredListings = listings.filter((prd) => prd.isFeatured === true);

const ProductListings = () => {
  const [featuredFilteredListings, setFeaturedFilteredListings] =
    useState(featuredListings);

  const { location, propertyType, status, setStatus } = useFilterStore();
  const [isApplying, setIsApplying] = useState(false);

  const navigate = useNavigate();

  const applyFilters = useCallback(() => {
    setIsApplying(true);
    // small delay to simulate processing / provide disabled state feedback
    const timer = setTimeout(() => {
      const q = location.trim().toLowerCase();
      // Always filter from the full featured set, not the previous
      // filtered result, so changing a filter never permanently narrows
      // what's available to the other filters.
      const results = featuredListings.filter((item) => {
        const matchLocation =
          !q ||
          (item.location && item.location.toLowerCase().includes(q)) ||
          (item.address && item.address.toLowerCase().includes(q));
        const matchType =
          propertyType === "All" ||
          item.propertyType === propertyType ||
          item.type === propertyType;
        const matchStatus = status === "All" || item.status === status;
        return matchLocation && matchType && matchStatus;
      });
      setFeaturedFilteredListings(results);
      setIsApplying(false);
    }, 150);
    return () => clearTimeout(timer);
  }, [location, propertyType, status]);

  useEffect(() => {
    return applyFilters();
  }, [applyFilters]);

  return (
    <div className="product-listings">
      <h2>Featured Listings</h2>

      {/*Filter controls */}
      <div className="control-row">
        <div className="product-controls">
          {propertyStatuses.map((btn) => (
            <button
              key={btn}
              onClick={() => setStatus(btn)}
              className={status === btn ? "active" : ""}
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="product-search">
          <p>{isApplying && "is applying..."}</p>
          <p>{featuredFilteredListings.length} found</p>
          {/* <div className="icon">
            <Icon name={"search"} />
          </div>
          <input placeholder="Search.." type="text" /> */}
        </div>
      </div>

      {/*Products controls */}

      <div id="listings" className="listings-container">
        {featuredFilteredListings.length ? (
          featuredFilteredListings.map((item) => (
            <ListingCard item={item} key={item.id} />
          ))
        ) : (
          <p>No products found. Click the button below to load more</p>
        )}
      </div>

      <button onClick={() => navigate("/properties")} className="browse-btn">
        Browse more properties
      </button>
    </div>
  );
};

export default ProductListings;
