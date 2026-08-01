import "./Header.css";
import useFilterStore from "../store/useFilterStore";
import { propertyLocations, propertyTypes } from "../data/listingsInfo";

const Header = () => {
  const { location, setLocation, propertyType, setPropertyType } = useFilterStore();

  return (
    <div className="Header">
      <header className="App-header">
        <div className="header-content">
          <div className="header-text">
            <h1>Buy, rent, or sell your property easily</h1>
            <p>A great platform to buy, sell or even rent out properties.</p>
          </div>
          {/* Quick search controls */}
          <div className="quick-search">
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
            <a href="#listings" className="header-button">
              Browse Properties
            </a>
          </div>
        </div>
        <div className="header-img">
          <img src="/heroHouse.png" className="App-logo" alt="logo" />
        </div>
      </header>
    </div>
  );
};

export default Header;
