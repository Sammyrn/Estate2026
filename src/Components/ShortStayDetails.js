import { useParams } from "react-router-dom";
import shortStays from "../data/shortStays.json";
import BookingForm from "./BookingForm";
import PropertyMap from "./PropertyMap";
import usePageTitle from "../hooks/usePageTitle";
import "./ShortStayDetails.css";
import { useState } from "react";

const ShortStayDetails = () => {
  const { id } = useParams();
  const stay = shortStays.find((item) => item.id === parseInt(id));
  const [selectedImage, setSelectedImage] = useState(0);
  usePageTitle(stay ? stay.name : "Stay not found");

  if (!stay) {
    return <div>Stay not found</div>;
  }

  return (
    <div className="staybay-details">
      <div className="staybay-details-main">
        <span className="staybay-details-tag">StayBay</span>
        <h2>{stay.name}</h2>
        <p className="staybay-details-price">
          <span>₦{stay.nightlyRate}</span> /night
          {stay.weekendRate && (
            <span className="staybay-details-subprice"> · ₦{stay.weekendRate} weekend</span>
          )}
        </p>

        <div className="images-container">
          <div className="selected-image-container">
            <img className="selected-image" src={stay.images[selectedImage]} alt={stay.name} />
          </div>
          {stay.images.length > 1 && (
            <div className="image-thumbnails">
              {stay.images.map((img, index) => (
                <img
                  key={index}
                  className="thumbnail-image"
                  src={img}
                  alt={index}
                  onClick={() => setSelectedImage(index)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="box">
          <p>{stay.description}</p>
          <p>Location: {stay.address}</p>
          <PropertyMap latitude={stay.latitude} longitude={stay.longitude} name={stay.name} />
          {stay.neighborhood && <p>{stay.neighborhood}</p>}
        </div>

        <div className="box booking-info">
          <h4>Booking details</h4>
          <ul className="detail-list">
            <li>Minimum stay: {stay.minStay}</li>
            <li>Max guests: {stay.maxGuests}</li>
            <li>Check-in: {stay.checkIn}</li>
            <li>Check-out: {stay.checkOut}</li>
            {stay.securityDeposit && <li>Security deposit: {stay.securityDeposit}</li>}
            {stay.cleaningFee && <li>Cleaning fee: {stay.cleaningFee}</li>}
            {stay.otherRate && <li>{stay.otherRate}</li>}
          </ul>
          {stay.earlyCheckInLateCheckOut && (
            <p className="note">Early check-in / late check-out: {stay.earlyCheckInLateCheckOut}</p>
          )}
          <p className="note">{stay.availabilityNote}</p>
        </div>

        <div className="box">
          <h4>What's included</h4>
          <p>{stay.includedInPrice}</p>
          {stay.notIncluded && (
            <>
              <h4>Not included</h4>
              <p>{stay.notIncluded}</p>
            </>
          )}
        </div>

        {stay.amenities && stay.amenities.length > 0 && (
          <div className="box">
            <h4>Amenities</h4>
            <ul className="pill-list">
              {stay.amenities.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        )}

        {stay.houseRules && stay.houseRules.length > 0 && (
          <div className="box">
            <h4>House rules</h4>
            <ul className="pill-list">
              {stay.houseRules.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
            {stay.additionalRules && <p className="note">{stay.additionalRules}</p>}
          </div>
        )}
      </div>

      <div className="contact">
        <BookingForm stay={stay} />
      </div>
    </div>
  );
};

export default ShortStayDetails;
