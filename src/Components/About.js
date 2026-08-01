import "./StaticPage.css";
import usePageTitle from "../hooks/usePageTitle";
import { SITE_NAME, SITE_WHATSAPP_NUMBER } from "../config";
import { buildWhatsAppLink } from "../utils/whatsapp";

const About = () => {
  usePageTitle("About Us");
  const whatsappLink = buildWhatsAppLink(
    SITE_WHATSAPP_NUMBER,
    "Hi, I'd like to know more about your listings."
  );

  return (
    <div className="static-page">
      <h1>About {SITE_NAME}</h1>
      <p className="lede">
        We help people find houses, land, and apartments to rent or buy across
        Bayelsa State — without the usual stress of unverified listings and
        agents who go quiet.
      </p>

      <p>
        Every property listed here is checked by us before it goes live.
        We work directly with landlords and trusted local agents across
        Yenagoa, Opolo, Amarata, Swali, Etegwe, Ogbia and surrounding areas,
        so what you see is what's actually available.
      </p>

      <div className="about-highlights">
        <div className="about-highlight">
          <h3>Verified listings</h3>
          <p>Every property is checked before it's published.</p>
        </div>
        <div className="about-highlight">
          <h3>Local knowledge</h3>
          <p>We know the neighborhoods, not just the addresses.</p>
        </div>
        <div className="about-highlight">
          <h3>Direct contact</h3>
          <p>Message the agent for a listing directly on WhatsApp.</p>
        </div>
      </div>

      <h2>Looking for a property?</h2>
      <p>
        Browse what's currently available, or reach out directly and we'll
        help you find something that fits.
      </p>

      <div className="cta-row">
        <a className="cta-primary" href="/properties">
          Browse Properties
        </a>
        <a
          className="cta-secondary"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Chat With Us
        </a>
      </div>
    </div>
  );
};

export default About;
