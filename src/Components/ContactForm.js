import { useState } from "react";
import "./contactForm.css";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { SITE_WHATSAPP_NUMBER, SITE_NAME } from "../config";

const ContactForm = ({ listing }) => {
  const priceLine = listing
    ? `₦${listing.price}${
        listing.pricePeriod && listing.pricePeriod !== "one-time"
          ? ` / ${listing.pricePeriod.replace("per ", "")}`
          : ""
      }`
    : "";

  const defaultMessage = listing
    ? `Hello, I'm interested in "${listing.name}" (${listing.address}, ${priceLine}). Could you share more details or a viewing schedule?`
    : "Hello, I'd like more information about this property.";

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: defaultMessage,
  });
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const whatsappNumber = SITE_WHATSAPP_NUMBER;

  const handleSubmit = (e) => {
    e.preventDefault();

    const fullMessage = [
      form.message,
      "",
      `Name: ${form.name}`,
      form.email ? `Email: ${form.email}` : null,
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
      <h2>Contact {SITE_NAME}</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          id="name"
          className="text-input"
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label htmlFor="phone">Phone:</label>
        <input
          id="phone"
          className="text-input"
          type="tel"
          name="phone"
          placeholder="Your Phone No."
          value={form.phone}
          onChange={handleChange}
          required
        />

        <label htmlFor="email">Email (optional):</label>
        <input
          id="email"
          className="text-input"
          type="email"
          name="email"
          placeholder="Your Email"
          value={form.email}
          onChange={handleChange}
        />

        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          cols={6}
          rows={8}
          className="text-input"
          name="message"
          placeholder="Your Message"
          value={form.message}
          onChange={handleChange}
          required
        />

        <button type="submit">Continue on WhatsApp</button>
      </form>

      {status === "sent" && (
        <p className="form-success">
          If WhatsApp didn't open automatically, popup blockers may be to
          blame — try submitting again, or message us directly at{" "}
          {whatsappNumber}.
        </p>
      )}
    </div>
  );
};

export default ContactForm;
