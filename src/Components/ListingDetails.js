import { useParams } from "react-router-dom";
import "./ListingDetails.css";
import listings from "../data/listings.json";
import ContactForm from "./ContactForm";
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

  return (
    <div className="listing-details">
      <div className="details">
        <div>
          <h2>{listing.name}</h2>
          <p className="price">
            <span>₦{listing.price}</span> /month
          </p>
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
          <p>Bedrooms: {listing.bedrooms}</p>
          <p>Bathrooms: {listing.bathrooms}</p>
          <p>Area: {listing.area}</p>
        </div>
        {/* Add more details as necessary */}
        <div className="box agent">
          <h4>Agent</h4>

          <div className="list-item">
            {/* <Icon size={20} /> */}
            {listing.agent.name}
          </div>
          <div className="list-item">
            {/* <Icon size={20} /> */}
            {listing.agent.contact}
          </div>
        </div>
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
