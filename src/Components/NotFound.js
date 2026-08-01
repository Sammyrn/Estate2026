import { Link } from "react-router-dom";
import "./NotFound.css";

const NotFound = () => {
  return (
    <div className="not-found">
      <h1>404</h1>
      <p>We couldn't find the page you're looking for.</p>
      <Link to="/" className="header-button">
        Back to Home
      </Link>
    </div>
  );
};

export default NotFound;
