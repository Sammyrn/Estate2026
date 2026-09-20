import { useState } from "react";
import "../Components/contactForm.css";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { SITE_WHATSAPP_NUMBER, SITE_NAME } from "../config";

const BookingForm = ({ stay }) => {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "",
    message: "",
  });
  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const whatsappNumber = SITE_WHATSAPP_NUMBER;

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullMessage = [
      `Hi, I'd like to book "${stay.name}" (${stay.address}).`,
      "",
      `Check-in: ${form.checkIn}`,
      `Check-out: ${form.checkOut}`,
      `Guests: ${form.guests}`,
      form.message ? `Note: ${form.message}` : null,
      "",
      `Name: ${form.name}`,
      `My number: ${form.phone}`,
    ]
      .filter(Boolean)
      .join("\n");

    const link = buildWhatsAppLink(whatsappNumber, fullMessage);
    window.open(link, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  return (
    <div className="container">
      <h2>Book with {SITE_NAME}</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="b-name">Name:</label>
        <input
          id="b-name"
          className="text-input"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Your Name"
          required
        />

        <label htmlFor="b-phone">Phone:</label>
        <input
          id="b-phone"
          className="text-input"
          name="phone"
          type="tel"
          value={form.phone}
          onChange={handleChange}
          placeholder="Your Phone No."
          required
        />

        <label htmlFor="b-checkin">Check-in date:</label>
        <input
          id="b-checkin"
          className="text-input"
          name="checkIn"
          type="date"
          value={form.checkIn}
          onChange={handleChange}
          required
        />

        <label htmlFor="b-checkout">Check-out date:</label>
        <input
          id="b-checkout"
          className="text-input"
          name="checkOut"
          type="date"
          value={form.checkOut}
          onChange={handleChange}
          required
        />

        <label htmlFor="b-guests">Number of guests:</label>
        <input
          id="b-guests"
          className="text-input"
          name="guests"
          type="number"
          min="1"
          max={stay?.maxGuests || undefined}
          value={form.guests}
          onChange={handleChange}
          placeholder={stay?.maxGuests ? `Max ${stay.maxGuests}` : ""}
          required
        />

        <label htmlFor="b-message">Anything else? (optional):</label>
        <textarea
          id="b-message"
          className="text-input"
          name="message"
          rows={3}
          value={form.message}
          onChange={handleChange}
          placeholder="Special requests, early check-in, etc."
        />

        <button type="submit">Continue on WhatsApp</button>
      </form>

      {status === "sent" && (
        <p className="form-success">
          If WhatsApp didn't open automatically, message us directly at{" "}
          {whatsappNumber} to confirm your booking.
        </p>
      )}
    </div>
  );
};

export default BookingForm;
