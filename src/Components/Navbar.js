import "./Navbar.css";
import { Icon } from "../assets/Icon";
import { useState } from "react";
import { Link } from "react-router-dom";
import { SITE_NAME, STAYBAY_NAME } from "../config";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { name: "Rent", path: "/properties" },
    { name: "Buy", path: "/properties" },
    { name: STAYBAY_NAME, path: "/stays" },
    { name: "List a Property", path: "/list-property" },
    { name: "About", path: "/about" },
  ];

  const closeMenu = () => setMenuOpen(false);

  const renderLink = (link, index) =>
    link.path.startsWith("#") ? (
      <li key={index}>
        <a href={link.path} onClick={closeMenu}>
          {link.name}
        </a>
      </li>
    ) : (
      <li key={index}>
        <Link to={link.path} onClick={closeMenu}>
          {link.name}
        </Link>
      </li>
    );

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/">
          <div className="navbar-logo">
            <img src="/Frame.png" alt="L-img" />
            <h1>{SITE_NAME}</h1>
          </div>
        </Link>
        <ul className="navbar-links">{links.map(renderLink)}</ul>
      </div>
      <div className="navbar-right">
        {/* <button className="navbarBtn">Donate</button> */}
        <div
          onClick={() => {
            setMenuOpen(!menuOpen);
          }}
          className="menuBtn"
        >
          <Icon name={"menu"} />
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <div className="close">
          <div onClick={closeMenu} className="closeBtn">
            <Icon name={"cancel"} />
          </div>
        </div>
        <ul className="mobile-navbar-links">{links.map(renderLink)}</ul>
        {/* <button className="mobile-navbarBtn">Donate</button> */}
      </div>
    </nav>
  );
};

export default Navbar;
