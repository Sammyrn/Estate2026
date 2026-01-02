import "./Navbar.css";
import { Icon } from "../assets/Icon";
import { useState } from "react";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    { name: "Rent", path: "/properties" },
    { name: "Buy", path: "/properties" },
    { name: "Sell", path: "#contact" },
    { name: "Manage Property", path: "#contact" },
    { name: "Resources", path: "/resources" },
  ];

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <a href="/">
          <div className="navbar-logo">
            <img src="./Frame.png" alt="L-img" />
            <h1>Logo</h1>
          </div>
        </a>
        <ul className="navbar-links">
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.path}>{link.name}</a>
            </li>
          ))}
        </ul>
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
      <div className={`mobile-menu ${menuOpen && "open"}`}>
        <div className="close">
          <div
            onClick={() => {
              setMenuOpen(!menuOpen);
            }}
            className="closeBtn"
          >
            <Icon name={"cancel"} />
          </div>
        </div>
        <ul className="mobile-navbar-links">
          {links.map((link, index) => (
            <li key={index}>
              <a href={link.path}>{link.name}</a>
            </li>
          ))}
        </ul>
        {/* <button className="mobile-navbarBtn">Donate</button> */}
      </div>
    </nav>
  );
};

export default Navbar;
