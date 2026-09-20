import { Link } from "react-router-dom";
import shortStays from "../data/shortStays.json";
import ShortStayCard from "./ShortStayCard";
import { STAYBAY_NAME } from "../config";
import "./StayBayPromo.css";

const StayBayPromo = () => {
  const featured = shortStays.filter((s) => s.isFeatured).slice(0, 3);
  const toShow = featured.length ? featured : shortStays.slice(0, 3);

  return (
    <div className="staybay-promo">
      <div className="staybay-promo-header">
        <div>
          <span className="staybay-promo-tag">New</span>
          <h2>
            Introducing {STAYBAY_NAME} — book a place for a night or two
          </h2>
          <p>Furnished short-stay apartments across Bayelsa, ready when you are.</p>
        </div>
        <Link to="/stays" className="staybay-promo-link">
          Explore {STAYBAY_NAME} →
        </Link>
      </div>

      <div className="product-listings">
        <div className="listings-container">
          {toShow.map((item) => (
            <ShortStayCard item={item} key={item.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default StayBayPromo;
