import "./Benefits.css";
import { useNavigate } from "react-router-dom";

const benefitItems = [
  {
    img: "./reciept.png",
    title: "Transparent pricing",
    text: "See the full price and fees upfront — no hidden charges or last-minute surprises.",
  },
  {
    img: "./checkhome.png",
    title: "Verified listings",
    text: "Every property is checked by our team before it goes live, so what you see is what's real.",
  },
  {
    img: "./arrowPercent.png",
    title: "Flexible financing",
    text: "Compare rent, sale, and payment-plan options to find what fits your budget.",
  },
  {
    img: "./mapMarker.png",
    title: "Local expertise",
    text: "Browse properties by neighborhood with insights from agents who know the area.",
  },
];

const Benefits = () => {
  const navigate = useNavigate();

  return (
    <div className="benefits">
      <div className="main-benefit">
        <h3>A new way to find homes</h3>
        <p>
          Find your dream place to live in with more than 1k+ properties listed
        </p>
        <button onClick={() => navigate("/properties")}>
          browse properties
        </button>
        <img src="/Illustration.png" alt="house" />
      </div>
      <div className="sub-benefits">
        {benefitItems.map((item) => (
          <div className="benefit-item" key={item.title}>
            <img src={item.img} alt={item.title} />
            <h4>{item.title}</h4>
            <p>{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Benefits;
