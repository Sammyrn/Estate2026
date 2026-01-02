import "./Benefits.css";
const Benefits = () => {
  return (
    <div className="benefits">
      <div className="main-benefit">
        <h3>A new way to find homes</h3>
        <p>
          Find your dream place to live in with more than 1k+ properties listed
        </p>
        <button>browse properties</button>
        <img src="./Illustration.png" alt="house" />
      </div>
      <div className="sub-benefits">
        <div className="benefit-item">
          <img src="./reciept.png" alt="benefit" />

          <h4>A new way to find homes</h4>
          <p>
            Find your dream place to live in with more than 1k+ properties
            listed
          </p>
        </div>
        <div className="benefit-item">
          <img src="./checkHome.png" alt="benefit" />

          <h4>A new way to find homes</h4>
          <p>
            Find your dream place to live in with more than 1k+ properties
            listed
          </p>
        </div>
        <div className="benefit-item">
          <img src="./arrowPercent.png" alt="benefit" />
          <h4>A new way to find homes</h4>
          <p>
            Find your dream place to live in with more than 1k+ properties
            listed
          </p>
        </div>
        <div className="benefit-item">
          <img src="./mapMarker.png" alt="benefit" />

          <h4>A new way to find homes</h4>
          <p>
            Find your dream place to live in with more than 1k+ properties
            listed
          </p>
        </div>
      </div>
    </div>
  );
};

export default Benefits;
