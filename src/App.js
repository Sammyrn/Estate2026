import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import ProductListings from "./Components/ProductListings";
import Benefits from "./Components/Benefits";
import ListingDetails from "./Components/ListingDetails";
import Properties from "./Components/Properties";
import Resources from "./Components/Resources";


const LandingPage = () => (
  <>
    <Header />
    <Benefits />
    <ProductListings />
  </>
);

function App() {
  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/property/:id" element={<ListingDetails />} />
          {/* Add any other neccessary routes */}
          <Route path="/properties" element={<Properties />} />
          <Route path="/resources" element={<Resources />} />

        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
