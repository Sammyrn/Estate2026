import { useState } from "react";
import "./ListProperty.css";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { SITE_WHATSAPP_NUMBER } from "../config";
import { propertyTypes } from "../data/listingsInfo";
import usePageTitle from "../hooks/usePageTitle";

const dealTypes = ["Rent", "Sell", "Lease"];

const ListProperty = () => {
  usePageTitle("List Your Property");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    dealType: "Rent",
    propertyType: propertyTypes.find((t) => t !== "All") || "House",
    location: "",
    price: "",
    notes: "",
  });
  const [status, setStatus] = useState("idle"); // idle | sent

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = [
      "Hi, I'd like to list a property with you.",
      "",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Deal type: ${form.dealType}`,
      `Property type: ${form.propertyType}`,
      `Location: ${form.location}`,
      form.price ? `Approximate price: ${form.price}` : null,
      form.notes ? `Notes: ${form.notes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const link = buildWhatsAppLink(SITE_WHATSAPP_NUMBER, message);
    window.open(link, "_blank", "noopener,noreferrer");
    setStatus("sent");
  };

  const dmLink = buildWhatsAppLink(
    SITE_WHATSAPP_NUMBER,
    "Hi, I'd like to list a property with you.\n\nProperty type: \nLocation: \nFor rent or sale: \nApproximate price: "
  );

  return (
    <div className="list-property-page">
      <div className="lp-intro">
        <h1>List your property</h1>
        <p>
          Choose whichever way is easiest for you. Either way, our team will
          arrange a visit to confirm details and take photos before your
          property goes live.
        </p>
      </div>

      <div className="lp-options">
        <div className="lp-card">
          <h3>Quick web form</h3>
          <p>A few basic details — takes under a minute.</p>

          {status === "sent" ? (
            <p className="lp-success">
              Thanks! If WhatsApp didn't open automatically, message us
              directly to continue.
            </p>
          ) : (
            <form className="lp-form" onSubmit={handleSubmit}>
              <label htmlFor="lp-name">Full name</label>
              <input
                id="lp-name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Tari West"
                required
              />

              <label htmlFor="lp-phone">WhatsApp number</label>
              <input
                id="lp-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="e.g. 0803 456 7890"
                required
              />

              <div className="lp-row">
                <div>
                  <label htmlFor="lp-dealtype">What do you want to do?</label>
                  <select
                    id="lp-dealtype"
                    name="dealType"
                    value={form.dealType}
                    onChange={handleChange}
                  >
                    {dealTypes.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="lp-proptype">Property type</label>
                  <select
                    id="lp-proptype"
                    name="propertyType"
                    value={form.propertyType}
                    onChange={handleChange}
                  >
                    {propertyTypes
                      .filter((t) => t !== "All")
                      .map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              <label htmlFor="lp-location">Location / area</label>
              <input
                id="lp-location"
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Opolo, Yenagoa"
                required
              />

              <label htmlFor="lp-price">
                Approximate price <span className="lp-optional">(optional)</span>
              </label>
              <input
                id="lp-price"
                name="price"
                value={form.price}
                onChange={handleChange}
                placeholder="e.g. 2,000,000 per year"
              />

              <label htmlFor="lp-notes">
                Anything else we should know?{" "}
                <span className="lp-optional">(optional)</span>
              </label>
              <textarea
                id="lp-notes"
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="Bedrooms, features, best time to visit..."
              />

              <button type="submit">Continue on WhatsApp</button>
            </form>
          )}
        </div>

        <div className="lp-secondary-options">
          <div className="lp-card">
            <h3>Message us</h3>
            <p>Chat with us directly on WhatsApp, in your own words.</p>
            <a
              className="lp-btn-outline"
              href={dmLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Open WhatsApp
            </a>
          </div>

          <div className="lp-card">
            <h3>Printable form</h3>
            <p>Fill by hand and hand it to our team, or send a photo of it via WhatsApp.</p>
            <a
              className="lp-btn-outline"
              href="/BPM-Landlord-Property-Submission-Form.docx"
              download
            >
              Download form
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListProperty;
