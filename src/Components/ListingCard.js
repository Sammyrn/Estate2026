import { Link } from "react-router-dom";
// import "./ProductListings.css";
import "./ListingCard.css";
import complexes from "../data/complexes.json";

const ListingCard = ({ item }) => {
  const imgSrc = item.images && item.images.length ? item.images[0] : "/house.jpeg";
  // Payment period is now a per-listing field (see data/listingsInfo.js ->
  // pricePeriods) instead of guessed from the status text.
  const priceSuffix =
    item.pricePeriod && item.pricePeriod !== "one-time"
      ? ` /${item.pricePeriod.replace("per ", "")}`
      : "";
  const complex = item.complexId ? complexes.find((c) => c.id === item.complexId) : null;

  return (
    <Link to={`/property/${item.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="product-card">
        <div className="product-img-wrap">
          <img src={imgSrc} className="product-img" alt={item.name} />
          {complex && <span className="complex-badge">Part of {complex.name}</span>}
        </div>
        <div className="product-details">
          <p className="price">
            <span>₦{item.price}</span>
            {priceSuffix}
          </p>
          <h3>{item.name}</h3>
          <p>{item.address}</p>
          <div className="divide" />
          <div className="bottom">
            <div className="bottom-item">
              <img src="/bed.png" alt="beds" />
              <p>{item.bedrooms ?? "N/A"} bedrooms</p>
            </div>
            <div className="bottom-item">
              <img src="/bathtub.png" alt="bathrooms" />
              <p>{item.bathrooms ?? "N/A"} bathrooms</p>
            </div>
            <div className="bottom-item">
              <img src="/set-square.png" alt="area" />
              <p>{item.area ?? "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
