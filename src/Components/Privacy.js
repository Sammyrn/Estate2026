import "./StaticPage.css";
import usePageTitle from "../hooks/usePageTitle";
import { SITE_NAME } from "../config";

const Privacy = () => {
  usePageTitle("Privacy Policy");

  return (
    <div className="static-page">
      <h1>Privacy Policy</h1>
      <p className="updated">Last updated: {new Date().getFullYear()}</p>

      <p>
        This page explains, in plain language, how {SITE_NAME} handles
        information. This site doesn't have user accounts, and it doesn't
        store any personal data on a server.
      </p>

      <h2>What we collect</h2>
      <p>
        We don't collect or store any personal information through this
        website. When you use a contact form, it opens WhatsApp with your
        message pre-filled — the message is sent directly to the property
        agent or to us via WhatsApp, not through this site.
      </p>

      <h2>WhatsApp</h2>
      <p>
        Any details you choose to share when you continue on WhatsApp (name,
        phone number, message) are handled by WhatsApp/Meta according to{" "}
        <a href="https://www.whatsapp.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
          WhatsApp's own privacy policy
        </a>
        , not ours.
      </p>

      <h2>Cookies &amp; tracking</h2>
      <p>
        This site does not use tracking cookies or third-party advertising
        scripts.
      </p>

      <h2>Changes</h2>
      <p>
        If how we handle information ever changes — for example, if we add
        account sign-in or online payments in future — this page will be
        updated to reflect that.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Reach out to us via the WhatsApp contact
        option on the site.
      </p>
    </div>
  );
};

export default Privacy;
