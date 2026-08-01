import { useState } from "react";
import "./Footer.css";
import { Icon } from "../assets/Icon";
import { buildWhatsAppLink } from "../utils/whatsapp";
import { SITE_WHATSAPP_NUMBER, SITE_NAME, SITE_SOCIALS } from "../config";

const socialIconList = [
  {
    key: "instagram",
    icon: "instagram",
    url: SITE_SOCIALS.instagram,
  },
  {
    key: "facebook",
    icon: "facebook",
    url: SITE_SOCIALS.facebook,
  },
  {
    key: "whatsapp",
    icon: "whatsapp",
    url:
      SITE_SOCIALS.whatsapp ||
      buildWhatsAppLink(SITE_WHATSAPP_NUMBER, "Hi, I'd like to know more."),
  },
  {
    key: "tiktok",
    icon: "tiktok",
    url: SITE_SOCIALS.tiktok,
  },
].filter((s) => s.url);

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    const message = `Hi, I'm a landlord interested in listing my property. You can reach me at: ${email}`;
    const link = buildWhatsAppLink(SITE_WHATSAPP_NUMBER, message);
    window.open(link, "_blank", "noopener,noreferrer");
    setEmail("");
  };

  const scheduleViewingLink = buildWhatsAppLink(
    SITE_WHATSAPP_NUMBER,
    "Hi, I'd like to schedule a viewing for a property."
  );
  const listPropertyLink = buildWhatsAppLink(
    SITE_WHATSAPP_NUMBER,
    "Hi, I'm a landlord and I'd like to list a property."
  );

  return (
    <>
      <div id="contact" className="contact">
        <p>No spam promise</p>
        <h2>Are you a landlord?</h2>
        <p>Discover ways to increase your home's value and get listed</p>
        <form className="input" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Continue on WhatsApp</button>
        </form>
        <p>We'll open WhatsApp so you can chat with us directly</p>
      </div>

      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h2>{SITE_NAME}</h2>
            <p>
              Verified houses, land, and apartments to rent or buy across
              Bayelsa State.
            </p>
          </div>

          <div className="footer-links">
            <h4>Company</h4>
            <a href="/about">About Us</a>
            <a href="#contact">Contact Us</a>
          </div>

          <div className="footer-links">
            <h4>Properties</h4>
            <a href="/properties">Browse Properties</a>
            <a href={scheduleViewingLink} target="_blank" rel="noopener noreferrer">
              Schedule a Viewing
            </a>
          </div>

          <div className="footer-links">
            <h4>Landlords</h4>
            <a href={listPropertyLink} target="_blank" rel="noopener noreferrer">
              List a Property
            </a>
          </div>

          <div className="footer-links">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
          {socialIconList.length > 0 && (
            <div className="footer-socials">
              {socialIconList.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.key}
                >
                  <Icon name={s.icon} size="20px" />
                </a>
              ))}
            </div>
          )}
        </div>
      </footer>
    </>
  );
};

export default Footer;
