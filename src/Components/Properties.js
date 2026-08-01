import listings from "../data/listings.json";
import "./Properties.css";
import ListingCard from "./ListingCard";
import { Icon } from "../assets/Icon";
import { useCallback, useEffect, useState } from "react";
import useFilterStore from "../store/useFilterStore";
import { propertyLocations, propertyStatuses, propertyTypes } from "../data/listingsInfo";
import usePageTitle from "../hooks/usePageTitle";

const Properties = () => {
  usePageTitle("Browse Properties");

  const {
    location,
    setLocation,
    propertyType,
    setPropertyType,
    status,
    setStatus,
  } = useFilterStore();
  const [filteredListings, setFilteredListings] = useState(listings);
  const [isApplying, setIsApplying] = useState(false);

  const applyFilters = useCallback(
    (e) => {
      if (e && e.preventDefault) e.preventDefault();
      setIsApplying(true);
      // small delay to simulate processing / provide disabled state feedback
      const timer = setTimeout(() => {
        const q = location.trim().toLowerCase();
        const results = listings.filter((item) => {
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
        setFilteredListings(results);
        setIsApplying(false);
      }, 150);
      return () => clearTimeout(timer);
    },
    [location, propertyType, status]
  );

  const clearFilters = () => {
    setLocation("");
    setPropertyType("All");
    setStatus("All");
    setFilteredListings(listings);
  };

  useEffect(() => {
    return applyFilters();
  }, [applyFilters]);
  
  return (
    <div className="Properties">
      <form className="quick-search" onSubmit={applyFilters}>
        <div className="search-item">
          <label htmlFor="location">Location</label>
          <select
            id="location"
            className="input"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            {propertyLocations.map((itm) => (
              <option key={itm} value={itm}>
                {itm}
              </option>
            ))}
          </select>
        </div>

        <div className="search-item">
          <label htmlFor="propertyType">Property Type</label>
          <select
            id="propertyType"
            className="input"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
          >
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        <div className="search-item">
          <label htmlFor="status">Property status</label>
          <select
            id="status"
            className="input"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {propertyStatuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="filters-actions">
          <button type="submit" className="header-button" disabled={isApplying}>
            <Icon name={"filter"} />
            <p>{isApplying ? "Applying..." : "Apply Filters"}</p>
          </button>
          <button
            type="button"
            className="header-button clear"
            onClick={clearFilters}
          >
            Clear
          </button>
        </div>
      </form>

      <h2>Browse Properties</h2>
      <p className="results-count">
        {filteredListings.length} properties found
      </p>

      <div className="product-listings">
        <div className="listings-container">
          {filteredListings.length ? (
            filteredListings.map((item) => (
              <ListingCard item={item} key={item.id} />
            ))
          ) : (
            <div className="empty-state">
              No properties found matching your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Properties;
