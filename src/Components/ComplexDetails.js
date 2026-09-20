import { useParams } from "react-router-dom";
import complexes from "../data/complexes.json";
import listings from "../data/listings.json";
import ListingCard from "./ListingCard";
import usePageTitle from "../hooks/usePageTitle";
import "./ComplexDetails.css";

const ComplexDetails = () => {
  const { id } = useParams();
  const complex = complexes.find((c) => c.id === id);
  usePageTitle(complex ? complex.name : "Complex not found");

  if (!complex) {
    return <div>Complex not found</div>;
  }

  const units = listings.filter((item) => item.complexId === complex.id);

  return (
    <div className="complex-details">
      <div className="complex-hero">
        <img
          src={complex.images && complex.images[0] ? complex.images[0] : "/house.jpeg"}
          alt={complex.name}
        />
        <div className="complex-hero-text">
          <h1>{complex.name}</h1>
          <p className="complex-address">{complex.address}</p>
          <p className="complex-unit-count">
            {units.length} unit{units.length !== 1 ? "s" : ""} listed
          </p>
        </div>
      </div>

      <p className="complex-description">{complex.description}</p>

      {complex.amenities && complex.amenities.length > 0 && (
        <div className="complex-amenities">
          <h4>Shared amenities</h4>
          <div className="amenities-list">
            {complex.amenities.map((a) => (
              <span key={a} className="amenity-pill">
                {a}
              </span>
            ))}
          </div>
        </div>
      )}

      <h4>Units in this complex</h4>
      <div className="product-listings">
        <div className="listings-container">
          {units.length ? (
            units.map((item) => <ListingCard item={item} key={item.id} />)
          ) : (
            <p>No units currently listed for this complex.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ComplexDetails;
