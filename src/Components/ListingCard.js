import { Link } from "react-router-dom";
import { Icon } from "../assets/Icon";
// import "./ProductListings.css";
import "./ListingCard.css";

const ListingCard = ({ item }) => {
  const imgSrc = item.images && item.images.length ? item.images[0] : "/house.jpeg";
  const priceSuffix = item.status && item.status.toLowerCase().includes("rent") ? " /month" : "";

  return (
    <Link to={`/property/${item.id}`} style={{ textDecoration: "none", color: "inherit" }}>
      <div className="product-card">
        <img src={imgSrc} className="product-img" alt={item.name} />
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
              <img src="bed.png" alt="beds" />
              <p>{item.bedrooms ?? "N/A"} bedrooms</p>
            </div>
            <div className="bottom-item">
              <img src="bathtub.png" alt="bathrooms" />
              <p>{item.bathrooms ?? "N/A"} bathrooms</p>
            </div>
            <div className="bottom-item">
              <img src="set-square.png" alt="area" />
              <p>{item.area ?? "N/A"}</p>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
