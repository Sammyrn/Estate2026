import "./ProductListings.css";
import listings from "../data/listings.json";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Icon } from "../assets/Icon";
import ListingCard from "./ListingCard";

const ProductListings = () => {
  const [option, setOption] = useState("Buy");
  const options = ["Buy", "Rent"];

  const navigate = useNavigate();

  const FeaturedListing = listings.filter((prd) => prd.isFeatured === true);
  const BuyListings = FeaturedListing.filter(
    (prd) => prd.status === "For Sale"
  );
  const RentListings = FeaturedListing.filter(
    (prd) => prd.status === "For Rent"
  );

  const product = option === "Buy" ? BuyListings : RentListings;

  return (
    <div className="product-listings">
      <h2>Featured Listings</h2>

      {/*Filter controls */}
      <div className="control-row">
        <div className="product-controls">
          {options.map((btn) => (
            <button
              key={btn}
              onClick={() => setOption(btn)}
              className={option === btn && "active"}
            >
              {btn}
            </button>
          ))}
        </div>

        <div className="product-search">
          <div className="icon">
            <Icon name={"search"} />
          </div>
          <input placeholder="Search.." type="text" />
        </div>
      </div>

      {/*Products controls */}

      <div id="listings" className="listings-container">
        {product.map((item, i) => (
          <ListingCard item={item} key={i} />
        ))}
      </div>

      <button onClick={() => navigate("/properties")} className="browse-btn">
        Browse more properties
      </button>
    </div>
  );
};

export default ProductListings;
