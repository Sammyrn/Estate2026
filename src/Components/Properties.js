import listings from "../data/listings.json";
import "./Properties.css";
import ListingCard from "./ListingCard";
import { Icon } from "../assets/Icon";
import { useState } from "react";

const Properties = () => {
  const propertyTypes = ["All", "House", "Land"];
  const propertyStatus = ["All", "For Sale", "For Rent"];

  const [location, setLocation] = useState("");
  const [propertyType, setPropertyType] = useState("All");
  const [status, setStatus] = useState("All");
  const [filteredListings, setFilteredListings] = useState(listings);
  const [isApplying, setIsApplying] = useState(false);

  const applyFilters = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    setIsApplying(true);
    // small delay to simulate processing / provide disabled state feedback
    setTimeout(() => {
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
  };

  const clearFilters = () => {
    setLocation("");
    setPropertyType("All");
    setStatus("All");
    setFilteredListings(listings);
  };

  return (
    <div className="Properties">
      <form className="quick-search" onSubmit={applyFilters}>
        <div className="search-item">
          <label htmlFor="location">Location</label>
          <input
            id="location"
            className="input"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter location"
          />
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
            {propertyStatus.map((s) => (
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
          <button type="button" className="header-button clear" onClick={clearFilters}>
            Clear
          </button>
        </div>
      </form>

      <h1>Browse Properties</h1>
      <p className="results-count">{filteredListings.length} properties found</p>

      <div className="product-listings">
        <div className="listings-container">
          {filteredListings.length ? (
            filteredListings.map((item) => <ListingCard item={item} key={item.id} />)
          ) : (
            <div className="empty-state">No properties found matching your filters.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Properties;
