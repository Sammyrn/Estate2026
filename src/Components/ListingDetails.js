import { useParams, Link } from "react-router-dom";
import "./ListingDetails.css";
import listings from "../data/listings.json";
import complexes from "../data/complexes.json";
import ContactForm from "./ContactForm";
import PropertyMap from "./PropertyMap";
import { useState } from "react";
import usePageTitle from "../hooks/usePageTitle";

const ListingDetails = () => {
  const { id } = useParams();
  const listing = listings.find((item) => item.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  usePageTitle(listing ? listing.name : "Listing not found");

  if (!listing) {
    return <div>Listing not found</div>;
  }

  const complex = listing.complexId
    ? complexes.find((c) => c.id === listing.complexId)
    : null;

  return (
    <div className="listing-details">
      <div className="details">
        <div>
          <h2>{listing.name}</h2>
          <p className="price">
            <span>₦{listing.price}</span>
            {listing.pricePeriod && listing.pricePeriod !== "one-time"
              ? ` /${listing.pricePeriod.replace("per ", "")}`
              : ""}
          </p>
          {complex && (
            <Link to={`/complex/${complex.id}`} className="complex-banner">
              Part of {complex.name} — view other units in this complex
            </Link>
          )}
        </div>

        <div className="images-container">
          {/* product status */}
          <div className="status-label">
            {listing.status}
          </div>

          {/* selected image */}
          <div className="selected-image-container">
            <img
              className="selected-image"
              src={listing.images[selectedImage]}
              alt="Selected"
            />
          </div>
          {/* select image */}

          <div className="image-thumbnails">
            {listing.images.map((img, index) => (
              <img
                className="thumbnail-image"
                key={index}
                src={img}
                alt={index}
                onClick={() => setSelectedImage(index)}
              />
            ))}
          </div>
        </div>

        <div className="box">
          <h3>Listing Details for Property ID: {id}</h3>

          <p>{listing.description}</p>
          <p>Location: {listing.address}</p>
          <PropertyMap
            latitude={listing.latitude}
            longitude={listing.longitude}
            name={listing.name}
          />
          <p>Bedrooms: {listing.bedrooms}</p>
          <p>Bathrooms: {listing.bathrooms}</p>
          <p>Area: {listing.area}</p>
        </div>
        {/* Add more details as necessary */}
        <div className="box amenities">
          <h4>Amenities</h4>
          <ul>
            {listing.amenities.map((amenity, index) => (
              <li key={index} className="list-item">
                {/* <Icon size={20} /> */}
                {amenity}
              </li>
            ))}
          </ul>
        </div>
        <div className="box features">
          <h4>Features</h4>
          <ul>
            {listing.features.map((amenity, index) => (
              <li key={index} className="list-item">
                {/* <Icon size={20} /> */}
                {amenity}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="contact">
        <ContactForm listing={listing} />
      </div>
    </div>
  );
};

export default ListingDetails;
