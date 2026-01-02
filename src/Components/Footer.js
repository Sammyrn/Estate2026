import "./Footer.css";


const Footer = () => {
  return (
    <>
      <div id="contact" className="contact">
        <p>No spam promise</p>
        <h2>Are you a landlord?</h2>
        <p>Discover ways to increase your home's value and get listed</p>
        <div className="input">
          <input type="text" placeholder="Enter your email address" />
          <button>Submit</button>
        </div>
        <p>Join 10,000+ landlords in our estatery community</p>
      </div>
      <div className="footer">
        <div className="footer-content">
            <h2>Logo</h2>
          <div className="footer-links">
            <h4>About</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
          <div className="footer-links">
            <h4>About</h4>

            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
          <div className="footer-links">
            <h4>Terms of Service</h4>

            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
          <div className="footer-links">
            <h4>About</h4>

            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
        <div className="divide" />
        <div className="footer-close">
          <p>© 2023 Your Company Name. All rights reserved.</p>
        </div>
      </div>
    </>
  );
};

export default Footer;
