import "./StaticPage.css";
import usePageTitle from "../hooks/usePageTitle";
import { SITE_NAME } from "../config";

const Terms = () => {
  usePageTitle("Terms of Service");

  return (
    <div className="static-page">
      <h1>Terms of Service</h1>
      <p className="updated">Last updated: {new Date().getFullYear()}</p>

      <p>
        By using this website, you agree to the following terms. If you don't
        agree, please don't use the site.
      </p>

      <h2>What this site is</h2>
      <p>
        {SITE_NAME} is a listings site for properties in Bayelsa State. We
        connect people looking for property with landlords and agents. We
        are not a party to any tenancy, sale, or rental agreement made
        between you and a landlord or agent.
      </p>

      <h2>Listing accuracy</h2>
      <p>
        We do our best to verify listings before they're published, but
        details like price, availability, and condition can change quickly.
        Always confirm current details directly with the agent before making
        any commitment or payment.
      </p>

      <h2>No online payments</h2>
      <p>
        This site does not process rent, deposits, or any payments. Any
        payment arrangement is made directly between you and the landlord or
        agent, outside of this website, and is your responsibility to
        verify.
      </p>

      <h2>Use of the site</h2>
      <ul>
        <li>Don't use this site for any unlawful purpose.</li>
        <li>
          Don't scrape, copy, or republish listings in bulk without
          permission.
        </li>
        <li>
          Contact information shared with agents via WhatsApp is used at
          your own discretion.
        </li>
      </ul>

      <h2>Changes</h2>
      <p>
        These terms may be updated as the site grows. Continued use of the
        site after changes means you accept the updated terms.
      </p>
    </div>
  );
};

export default Terms;
