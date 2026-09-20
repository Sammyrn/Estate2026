import shortStays from "../data/shortStays.json";
import "./Properties.css";
import "./ShortStays.css";
import ShortStayCard from "./ShortStayCard";
import { useCallback, useEffect, useState } from "react";
import { shortStayLocations } from "../data/shortStayInfo";
import usePageTitle from "../hooks/usePageTitle";
import { STAYBAY_NAME } from "../config";

const ShortStays = () => {
  usePageTitle(`${STAYBAY_NAME} — Short Stays`);

  const [location, setLocation] = useState("");
  const [guests, setGuests] = useState("");
  const [filtered, setFiltered] = useState(shortStays);
  const [isApplying, setIsApplying] = useState(false);

  const applyFilters = useCallback(
    (e) => {
      if (e && e.preventDefault) e.preventDefault();
      setIsApplying(true);
      const timer = setTimeout(() => {
        const q = location.trim().toLowerCase();
        const minGuests = guests ? parseInt(guests) : 0;
        const results = shortStays.filter((item) => {
          const matchLocation =
            !q ||
            (item.location && item.location.toLowerCase().includes(q)) ||
            (item.address && item.address.toLowerCase().includes(q));
          const matchGuests = !minGuests || item.maxGuests >= minGuests;
          return matchLocation && matchGuests;
        });
        setFiltered(results);
        setIsApplying(false);
      }, 150);
      return () => clearTimeout(timer);
    },
    [location, guests]
  );

  const clearFilters = () => {
    setLocation("");
    setGuests("");
    setFiltered(shortStays);
  };

  useEffect(() => {
    return applyFilters();
  }, [applyFilters]);

  return (
    <div className="Properties">
      <div className="staybay-intro">
        <h1>{STAYBAY_NAME}</h1>
        <p>Book a furnished place for a night, a weekend, or a few days across Bayelsa.</p>
      </div>

      <form className="quick-search" onSubmit={applyFilters}>
        <div className="search-item">
          <label htmlFor="stay-location">Location</label>
          <select
            id="stay-location"
            className="input"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option value="">All Locations</option>
            {shortStayLocations.map((itm) => (
              <option key={itm} value={itm}>
                {itm}
              </option>
            ))}
          </select>
        </div>

        <div className="search-item">
          <label htmlFor="stay-guests">Guests</label>
          <select
            id="stay-guests"
            className="input"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="">Any</option>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n}+
              </option>
            ))}
          </select>
        </div>

        <div className="filters-actions">
          <button type="submit" className="header-button" disabled={isApplying}>
            <p>{isApplying ? "Applying..." : "Apply Filters"}</p>
          </button>
          <button type="button" className="header-button clear" onClick={clearFilters}>
            Clear
          </button>
        </div>
      </form>

      <p className="results-count">{filtered.length} stays found</p>

      <div className="product-listings">
        <div className="listings-container">
          {filtered.length ? (
            filtered.map((item) => <ShortStayCard item={item} key={item.id} />)
          ) : (
            <div className="empty-state">No stays found matching your filters.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShortStays;
