import "./Header.css";

const Header = () => {
  // property types
  const propertyTypes = ["House", "Apartment", "Land"];
  return (
    <div className="Header">
      <header className="App-header">
        <div className="header-content">
          <h1>Buy, rent, or sell your property easily</h1>
          <p>A great platform to buy, sell or even rent out properties.</p>

          {/* Quick search controls */}
          <div className="quick-search">
            <div className="search-item">
              <label>Location</label>
              <input
                className="input"
                type="text"
                value={"Yenagoa NG"}
                placeholder="Enter location"
              />
            </div>
            <div className="search-item">
              <label>Property Type</label>
              <select className="input" placeholder="Enter property type">
                {propertyTypes.map((type, index) => (
                  <option key={index} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <a href="#listings"  className="header-button">Browse Properties</a>
          </div>
        </div>
        <div className="header-img">
          <img src="./heroHouse.png" className="App-logo" alt="logo" />
        </div>
      </header>
    </div>
  );
};

export default Header;
